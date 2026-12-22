"""Copia recursos publicados y genera vínculos explícitos para geoSMart."""
from pathlib import Path
import json
import shutil

root = Path(__file__).resolve().parents[1]
src = root / "datos/publicados/geografias"
dst = root / "site/geografias"


def objects(filename, layer_id):
    data = json.loads((src / filename).read_text(encoding="utf-8"))
    if data.get("type") != "FeatureCollection":
        raise ValueError(f"{filename}: se esperaba FeatureCollection")
    by_id = {}
    for feature in data["features"]:
        props = feature["properties"]
        identifier = props.get("id")
        if identifier is None or str(identifier) == "":
            raise ValueError(f"{filename}: identificador faltante")
        key = f"{layer_id}:{identifier}"
        if key in by_id:
            raise ValueError(f"{filename}: ID duplicado {key}")
        by_id[key] = props
    return by_id


def build_relations():
    parties = objects("partido.geojson", "partido")
    localities = objects("localidades.geojson", "localidades")
    by_code = {}
    for key, props in parties.items():
        code = props.get("cod_partido")
        if not isinstance(code, str) or not code.strip() or code in by_code:
            raise ValueError(f"Partido: código faltante o ambiguo en {key}")
        by_code[code] = key

    links, unmatched = [], []
    for key, props in localities.items():
        code = props.get("cod_partido")
        target = by_code.get(code) if isinstance(code, str) else None
        if target:
            links.append({"from": key, "to": target, "kind": "partido_codigo"})
        else:
            unmatched.append(key)
    return {
        "version": 1,
        "types": {
            "partido_codigo": {
                "forward": "Partido de referencia",
                "reverse": "Localidad vinculada",
                "method": "Coincidencia exacta de cod_partido en las capas publicadas; no equivale a una comprobación de pertenencia o contención espacial.",
                "classification": "Relación atributiva derivada"
            }
        },
        "links": links,
        "unmatched": unmatched
    }


def main():
    # Validar antes de reemplazar recursos generados.
    relations = build_relations()
    dst.mkdir(parents=True, exist_ok=True)
    for path in src.iterdir():
        if path.suffix.lower() in {".geojson", ".gpkg"}:
            shutil.copy2(path, dst / path.name)
            print(path.name)
    target = dst / "relaciones.json"
    target.write_text(json.dumps(relations, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{target.name}: {len(relations['links'])} vínculos; {len(relations['unmatched'])} sin correspondencia")


if __name__ == "__main__":
    main()
