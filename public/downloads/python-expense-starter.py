"""Practice project: group positive expenses by category."""
SAMPLE = [
    ("အစားအသောက်", 1200),
    ("သွားလာရေး", 800),
    ("အစားအသောက်", 1800),
    ("သွားလာရေး", 0),
    ("အခြား", -100),
]


def summary(rows):
    """Return a dictionary of category totals for positive amounts."""
    # Replace this line with your solution.
    raise NotImplementedError("Fill in summary() first")


if __name__ == "__main__":
    assert summary(SAMPLE) == {"အစားအသောက်": 3000, "သွားလာရေး": 800}
    assert summary([]) == {}
    assert summary([("အခြား", 0), ("အခြား", -10)]) == {}
    print("စစ်ဆေးချက်များ အောင်မြင်ပါသည်။")
