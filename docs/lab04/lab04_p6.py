"""
Lab 04, Problem 6 - Football Players

Write the methods of the classes below. Save this file as lab04_p6.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 6
"""


class Player:
    """p = Player("Ann", "Reds")."""

    def __init__(self, name, team):
        """Store name and team."""

    def is_same_team(self, other):
        """Return True if other plays in the same team."""


class FootballPlayer(Player):
    """f = FootballPlayer("Messi", "Inter", 10, "FW") -> str(f) is "Messi #10 (FW)"."""

    def __init__(self, name, team, number, position):
        """Let Player store name and team (super().__init__). Store number and position."""

    def is_same_position(self, other):
        """Return True if other plays in the same position."""

    def __str__(self):
        """Return "name #number (position)", for example "Messi #10 (FW)"."""
