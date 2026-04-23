from fastapi import FastAPI
import random

app = FastAPI(title="WasteWise Analytics API")

CATEGORIES = ["Plastic", "Paper", "Metal", "Glass", "Organic", "Electronic"]

@app.get("/classify")
async def classify_waste():
    item = random.choice(CATEGORIES)
    confidence = round(random.uniform(0.85, 0.99), 2)
    reward_points = random.randint(5, 20)
    
    return {
        "detected_item": item,
        "confidence": confidence,
        "recyclability": "High" if item != "Electronic" else "Specialized Processing Required",
        "reward_points": reward_points,
        "carbon_saved": f"{round(random.uniform(0.1, 0.5), 2)} kg"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8016)
