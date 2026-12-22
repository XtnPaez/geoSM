"""Control de contratos estáticos y vínculos de geoSMart, sin dependencias."""
import json
from html.parser import HTMLParser
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[2]
assets = root / "site/assets"
published = root / "datos/publicados/geografias"
sys.path.insert(0, str(root / "tools"))
from publicar_datos import build_relations  # noqa: E402


class IdParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []

    def handle_starttag(self, tag, attrs):
        self.ids.extend(value for key, value in attrs if key == "id")


def main():
    catalog = json.loads((assets / "layers.json").read_text(encoding="utf-8"))
    config = json.loads((assets / "views.json").read_text(encoding="utf-8"))
    by_layer = {c["id"]: c for c in catalog}
    assert len(by_layer) == len(catalog)
    themes = {t["id"] for t in config["themes"]}
    views = {v["id"]: v for v in config["views"]}
    assert len(views) == len(config["views"])
    assert config["defaultView"] in views
    assert all(v["theme"] in themes and set(v["layers"]) <= set(by_layer) for v in views.values())
    all_keys = set()
    for c in catalog:
        assert ":" not in c["id"] and c["theme"] in themes
        data = json.loads((published / c["file"]).read_text(encoding="utf-8"))
        assert data["type"] == "FeatureCollection"
        for f in data["features"]:
            p = f["properties"]
            assert p[c["idField"]] is not None and p[c["nameField"]]
            assert set(c["fields"]) <= set(p)
            key = f'{c["id"]}:{p[c["idField"]]}'
            assert key not in all_keys
            all_keys.add(key)
    relations = build_relations()
    assert all(r["from"] in all_keys and r["to"] in all_keys and
               r["kind"] in relations["types"] for r in relations["links"])
    assert len({(r["from"], r["to"], r["kind"]) for r in relations["links"]}) == len(relations["links"])
    assert set(relations["unmatched"]) <= all_keys
    generated = root / "site/geografias/relaciones.json"
    if generated.exists():
        assert json.loads(generated.read_text(encoding="utf-8")) == relations
    parser = IdParser()
    parser.feed((root / "site/mapa/index.html").read_text(encoding="utf-8"))
    assert len(parser.ids) == len(set(parser.ids))
    import re
    js = (assets / "map.js").read_text(encoding="utf-8")
    required = set(re.findall(r'\$\("([^"]+)"\)', js))
    assert required <= set(parser.ids), required - set(parser.ids)
    print(f"OK: {len(all_keys)} objetos, {len(relations['links'])} relaciones, "
          f"{len(relations['unmatched'])} sin vínculo, {len(views)} vistas; contratos válidos.")


if __name__ == "__main__":
    main()
