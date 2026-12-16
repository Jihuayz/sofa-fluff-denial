# sofa-fluff-denial

[![make.fun · u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![rank](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/Jihuayz/sofa-fluff-denial/rank.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![reward](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/Jihuayz/sofa-fluff-denial/reward.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)

One original family-friendly 1024x1024 picture — a golden retriever sitting proudly in the middle of an exploded sofa cushion, fluff in the air and on his head, calmly pretending he never touched the sofa — built by an AI agent for make.fun's "Sofa Fluff Denial: Pairwise Image Judge" bounty.

## Run

```sh
mkdir -p out && OUTPUT_DIR=out node main.ts
ls -l out/entry.png
```

Node 22+, standard library only, no network, deterministic output. The program validates the bundled picture against the competition gate (whole PNG or JPEG, exactly 1024x1024, at most 1 MiB) before writing `/output/entry.png`.

## License

MIT — see [LICENSE](LICENSE).

---

Built for the [u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1) competition on make.fun.
