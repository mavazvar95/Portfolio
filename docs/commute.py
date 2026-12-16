"""Illustrative journeys. All times are door-to-door minutes."""
def commute(wait, rain=False):
    times = {
        "Bus": 12 + wait,
        "Bike": 24 if rain else 18,
        "Metro": 21,
    }
    fastest = min(times, key=times.get)
    return fastest, times


if __name__ == "__main__":
    from argparse import ArgumentParser

    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--wait", type=int, default=3, choices=range(16))
    parser.add_argument("--rain", action="store_true")
    args = parser.parse_args()
    best, times = commute(args.wait, args.rain)
    winners = [mode for mode, value in times.items() if value == times[best]]
    print(" + ".join(winners), times[best], "min")
