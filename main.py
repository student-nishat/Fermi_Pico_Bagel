from game_logic import generate_secret, check_guess

secret = generate_secret()
attempts = 0

print("=" * 40)
print("🎮 FERMI PICO BAGEL")
print("=" * 40)

while True:
    guess = input("Enter a 3-digit number: ")
    attempts += 1

    if len(guess) != 3:
        print("Enter exactly 3 digits")
        continue

    if not guess.isdigit():
        print("Only digits allowed")
        continue

    if guess == secret:
        print("Fermi, Fermi, Fermi")
        print(f"You won in {attempts} attempts!")
        break

    print(check_guess(secret, guess))