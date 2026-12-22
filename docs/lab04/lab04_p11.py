"""
Lab 04, Problem 11 - Wizard Duel

Write the methods of the classes below. Save this file as lab04_p11.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 11
"""


class Wizard:
    """a = Wizard("Ann", 100, 50); a.cast(Fireball(), b) -> True."""

    def __init__(self, name, hp, mana):
        """Store name, hp and mana."""

    def cast(self, spell, target):
        """Not enough mana for spell.cost: return False. Else pay the mana, let the spell do its work
        (spell.use(self, target)) and return True."""

    def is_alive(self):
        """Return True if hp is more than 0."""


class Spell:
    """Every spell has a cost and a use(). Make Spell abstract: nobody can write Spell()."""
    cost = 0

    def use(self, caster, target):
        """Every child class writes its own use()."""


class Fireball(Spell):
    """Costs 20 mana. Takes 30 hp from the target (0 at least)."""
    cost = 20

    def use(self, caster, target):
        """Take 30 hp from target. hp never goes below 0."""


class Heal(Spell):
    """Costs 15 mana. Gives the caster 25 hp."""
    cost = 15

    def use(self, caster, target):
        """Add 25 hp to caster."""
