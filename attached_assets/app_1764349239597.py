from __future__ import annotations

import os
import random
from datetime import datetime
from typing import Dict, Any, List

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret")


CASES: List[Dict[str, Any]] = [
    {
        "id": "little-boxes",
        "name": "Маленькие ящики",
        "price": 100,
        "rarity": "epic",
        "image": "/static/hero-case.png",
        "tag": "Рулетка",
        "drops": [
            {"name": "Neon AK", "chance": 24},
            {"name": "Neon LR", "chance": 22},
            {"name": "Neon M39", "chance": 30},
            {"name": "Legendary Neon", "chance": 24},
        ],
    },
    {
        "id": "midnight",
        "name": "Полночь",
        "price": 100,
        "rarity": "rare",
        "image": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80&sat=-14",
        "tag": "Контракт",
        "drops": [
            {"name": "Night AK", "chance": 34},
            {"name": "Night Thompson", "chance": 28},
            {"name": "Night Bolt", "chance": 22},
            {"name": "Starfall M249", "chance": 16},
        ],
    },
]


def roll_drop(case: Dict[str, Any]) -> Dict[str, Any]:
    roll = random.random() * 100
    acc = 0.0
    for drop in case["drops"]:
        acc += drop["chance"]
        if roll <= acc:
            return drop
    return case["drops"][-1]


@app.route("/")
def home() -> str:
    nav_links = [
        {"label": "Главная", "href": "/"},
        {"label": "Кейсы", "href": "#catalog"},
        {"label": "Контракт", "href": "#contract"},
        {"label": "Апгрейд", "href": "#upgrade"},
    ]
    return render_template(
        "index.html",
        title="STEELS CASE",
        nav_links=nav_links,
        cases=CASES,
        online=random.randint(64, 104),
        timestamp=datetime.now(),
    )


@app.get("/api/cases")
def api_cases():
    return jsonify({"cases": CASES})


@app.post("/api/open/<case_id>")
def api_open(case_id: str):
    case = next((c for c in CASES if c["id"] == case_id), None)
    if not case:
        return jsonify({"error": "not_found"}), 404
    drop = roll_drop(case)
    return jsonify({"drop": drop, "case": case})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
