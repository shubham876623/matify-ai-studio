import requests

url = "https://api.heygen.com/v2/photo_avatar/photo/generate"

headers = {
    "accept": "application/json",
    "content-type": "application/json",
    "x-api-key": "<your-api-key>"
}

response = requests.post(url, headers=headers)

print(response.text)