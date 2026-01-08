from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()
client = OpenAI()

def test_openai():
    response = client.chat.completions.create(
        model="gpt-4.1",
        messages=[
            {"role": "user", "content": "Say hello in Hinglish"}
        ]
    )
    return response.choices[0].message.content
