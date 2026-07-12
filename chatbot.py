from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

def get_response(user_input):
    try:
        response = client.models.generate_content(
            model="models/gemini-3.1-flash-lite",
            contents=user_input
        )
        return response.text

    except Exception as e:
        return str(e)