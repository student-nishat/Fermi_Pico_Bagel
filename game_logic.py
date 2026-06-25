import random

def generate_secret():
    return "".join(random.sample("0123456789", 3))

def check_guess(secret, guess):
    output = []

    for i in range(len(secret)):
        if guess[i] == secret[i]:
            output.append("Fermi")
        elif guess[i] in secret:
            output.append("Pico")

    if not output:
        return "Bagel"

    return ", ".join(output)