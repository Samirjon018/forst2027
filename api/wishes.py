from datetime import datetime, timezone
from enum import Enum
import random
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="frost27 Wishes Microservice",
    description="Python FastAPI service for generating 2027 New Year wishes.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Locale(str, Enum):
    uz = "uz"
    en = "en"
    ru = "ru"


WISH_BANK: dict[Locale, list[str]] = {
    Locale.uz: [
        "Yangi 2027-yil sizga mustahkam sog'lik, ulkan muvaffaqiyat va baraka olib kelsin!",
        "Har bir yangi kuningiz ilhom, ezgu niyatlar ro'yobi va qordek musaffo quvonchlarga to'la bo'lsin.",
        "2027-yilda eng dadil g'oyalaringiz amalga oshsin, yaqinlaringiz doim yoningizda bo'lsin!",
        "Yangi yil qadami qutlug' kelib, mehnatlaringizning munosib mevasini ko'rish nasib etsin.",
    ],
    Locale.en: [
        "May 2027 bring you bold breakthroughs, lasting health, and moments worth remembering.",
        "Wishing you a crisp winter start and a year full of clarity, momentum, and joy.",
        "Here is to new horizons, meaningful milestones, and warmth around you throughout 2027.",
        "May every challenge in 2027 turn into a stepping stone toward your biggest goals.",
    ],
    Locale.ru: [
        "Пусть 2027 год принесёт крепкое здоровье, смелые победы и тепло в каждый дом!",
        "Желаю ярких идей, уверенного роста и исполнения самых заветных желаний в новом году.",
        "Пусть каждый день 2027 года будет наполнен вдохновением, гармонией и радостью.",
        "С Новым 2027 годом! Пусть удача сопутствует всем вашим начинаниям.",
    ],
}


class WishCreate(BaseModel):
    author_name: str = Field(..., min_length=2, max_length=80)
    message: str = Field(..., min_length=3, max_length=400)
    locale: Locale = Locale.uz


class WishResponse(BaseModel):
    author_name: str
    message: str
    locale: Locale
    created_at: str


CUSTOM_WISHES: list[WishResponse] = []


@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "frost27-wishes-api"}


@app.get("/api/wishes/random")
def random_wish(locale: Locale = Query(default=Locale.uz)) -> dict[str, str]:
    pool = WISH_BANK[locale]
    return {
        "locale": locale.value,
        "wish": random.choice(pool),
        "generated_at": datetime.now(timezone.utc).isoformat(),
    }


@app.get("/api/wishes", response_model=list[WishResponse])
def list_wishes(locale: Locale | None = None) -> list[WishResponse]:
    if locale is None:
        return CUSTOM_WISHES
    return [item for item in CUSTOM_WISHES if item.locale == locale]


@app.post("/api/wishes", response_model=WishResponse, status_code=201)
def create_wish(payload: WishCreate) -> WishResponse:
    cleaned_author = payload.author_name.strip()
    cleaned_message = payload.message.strip()
    if not cleaned_author or not cleaned_message:
        raise HTTPException(status_code=400, detail="Author and message cannot be empty.")

    record = WishResponse(
        author_name=cleaned_author,
        message=cleaned_message,
        locale=payload.locale,
        created_at=datetime.now(timezone.utc).isoformat(),
    )
    CUSTOM_WISHES.insert(0, record)
    return record
