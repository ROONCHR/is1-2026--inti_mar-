#!/usr/bin/env bash
# Prueba de humo del MVP (Semana 16).
# Uso: bash scripts/prueba-de-humo.sh <url-base-con-/api> [archivo-del-pedido]
# Ejemplo: bash scripts/prueba-de-humo.sh http://127.0.0.1:8080/api src/pedido-prueba.json
# Sale con código 0 si todas las comprobaciones pasan y con 1 si falla alguna.
set -u

BASE="${1:?Falta la URL base, por ejemplo http://127.0.0.1:8080/api}"
PEDIDO="${2:-src/pedido-prueba.json}"
INTENTOS="${ESPERA_INTENTOS:-30}"
RESPUESTA="$(mktemp)"
trap 'rm -f "$RESPUESTA"' EXIT
fallos=0

# La instancia recién desplegada tarda en arrancar: se espera hasta 2 s por intento.
for _ in $(seq 1 "$INTENTOS"); do
  codigo="$(curl -s -o /dev/null -w '%{http_code}' "$BASE/platos/12" || true)"
  [[ "$codigo" = "200" ]] && break
  sleep 2
done

# comprobar <nombre> <código esperado> <texto esperado en el cuerpo, o vacío> <argumentos de curl...>
comprobar() {
  local nombre="$1" esperado="$2" texto="$3" obtenido
  shift 3
  obtenido="$(curl -s -o "$RESPUESTA" -w '%{http_code}' "$@" || true)"
  if [[ "$obtenido" != "$esperado" ]]; then
    echo "FALLA  $nombre: esperaba $esperado y obtuvo $obtenido"
    fallos=$((fallos + 1))
    return
  fi
  if [[ -n "$texto" ]] && ! grep -q "$texto" "$RESPUESTA"; then
    echo "FALLA  $nombre: el cuerpo no trae '$texto'"
    fallos=$((fallos + 1))
    return
  fi
  echo "OK     $nombre ($obtenido)"
}

comprobar "GET /platos/12 existe" 200 "Ceviche Mixto" "$BASE/platos/12"
comprobar "GET /platos/99999 no existe" 404 "codigo" "$BASE/platos/99999"
comprobar "GET /platos/abc es inválido" 400 "codigo" "$BASE/platos/abc"
comprobar "POST /pedidos crea un pedido" 201 "RECIBIDO_COCINA" -X POST -H "Content-Type: application/json" -d "@$PEDIDO" "$BASE/pedidos"

if [[ "$fallos" -ne 0 ]]; then
  echo "Prueba de humo: $fallos comprobación(es) fallida(s)"
  exit 1
fi
echo "Prueba de humo: todas las comprobaciones pasaron"