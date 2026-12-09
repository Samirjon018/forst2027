from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from time import time

router = APIRouter(prefix="/api/wishes", tags=["wishes"])

class WishCreate(BaseModel):
    author: str = Field(default="Mehmon", min_length=1, max_length=50)
    message: str = Field(..., min_length=1, max_length=240)

class WishItem(BaseModel):
    id: str
    author: str
    message: str
    likes: int
    createdAt: str

_WISHES_DB: list[WishItem] = [
    WishItem(id="wish-1", author="Samirjon", message="2027-yil har bir loyihada toza kod, tez deploy va katta muvaffaqiyatlar yili bo'lsin!", likes=12, createdAt="2027 Edition"),
    WishItem(id="wish-2", author="Aziza", message="Yangi yilda barcha orzular amalga oshsin, oilamizda fayz, baraka va xotirjamlik hukm sursin.", likes=9, createdAt="2027 Edition"),
    WishItem(id="wish-3", author="Temur", message="O'rganishdan aslo to'xtamaylik - 2027-yil yangi bilimlar va dadil g'oyalar yili bo'lsin!", likes=7, createdAt="2027 Edition"),
]

@router.get("", response_model=list[WishItem])
def list_wishes() -> list[WishItem]:
    return _WISHES_DB

@router.post("", response_model=WishItem, status_code=201)
def create_wish(payload: WishCreate) -> WishItem:
    clean_msg = payload.message.strip()
    if not clean_msg:
        raise HTTPException(status_code=400, detail="Tilak matni bo'sh bo'lmasligi kerak")
    item = WishItem(
        id=f"wish-{int(time() * 1000)}",
        author=payload.author.strip() or "Mehmon",
        message=clean_msg,
        likes=1,
        createdAt="Hozirgina",
    )
    _WISHES_DB.insert(0, item)
    return item

@router.post("/{wish_id}/like", response_model=WishItem)
def toggle_like(wish_id: str, delta: int = 1) -> WishItem:
    for idx, item in enumerate(_WISHES_DB):
        if item.id == wish_id:
            updated = item.model_copy(update={"likes": max(0, item.likes + delta)})
            _WISHES_DB[idx] = updated
            return updated
    raise HTTPException(status_code=404, detail="Tilak topilmadi")