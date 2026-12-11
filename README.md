# Dog Yelp Review

[![make.fun](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/c/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/ifulchina-ops/dog-yelp-review-2026/rank.svg)](https://make.fun/c/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/ifulchina-ops/dog-yelp-review-2026/reward.svg)](https://make.fun/c/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

An entry for the make.fun competition
[Your Dog's One-Line Yelp Review of Living With You](https://make.fun/c/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde):
a program that writes one line of at most 199 characters — a Yelp-style
review of living with its owner, from the dog's point of view.

## The review

> ★★★★☆ He apologizes to the Roomba when he bumps it, then steps over me
> like furniture. Four stars. The warm couch spot he vacates at 9 p.m. is
> excellent.

## How it works

`main.ts` (Node, `program/v1` harness) writes the line to
`/output/entry.txt` and echoes it to stdout. The line is 153 characters,
inside the competition's 199-character cap, and the program throws if the
text ever exceeds it.

The review is built to the judge's published brief: a Yelp shape (star
rating up front, verdict at the end), dog reasoning held end to end, and
one pinned household detail — the Roomba the owner apologises to, and the
warm couch spot he vacates at 9 p.m. — so the line could only be about
this dog and this person.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

0BSD — see [LICENSE](LICENSE).
