<script setup lang="ts">
import Code from "./contents/code.md";
import Install from "./contents/install.md";

import Icon from "./components/Icon.vue";

const today = new Date().getFullYear();
</script>

<template>
  <div class="home">
    <main class="main">
      <section class="main__up">
        <div class="up__div_01">
          <div class="up__fig_01">
            <Icon link="/icons/logo.svg" />
            <div class="up__caption">Nodemediajs</div>
          </div>
          <div class="main__texts">
            <h2 class="up__h1">
              Video processing without the command-line headache.
            </h2>
            <p class="up__p">
              A TypeScript-first Node.js library for inspecting, converting,
              trimming, splitting, and managing video files with a simple,
              developer-friendly API.
            </p>
          </div>
          <div class="up__closer">
            <div class="up__install"><Install /></div>
            <button class="up__btn">
              <a class="up__btn__link" href="/guide">Get Started &rarr;</a>
            </button>
          </div>
        </div>
        <div class="up__div_02">
          <Code />
        </div>
      </section>
      <section class="main__down">
        <h2 class="down__h2">Everything you need to work with video</h2>
        <ul class="down__list">
          <li class="down__item">
            <figure class="down__figure">
              <Icon link="/features/video-metadata.svg" />
              <figcaption class="down__caption">
                <h3 class="down__h3">Video metadata</h3>
                <p class="down__p">
                  Read useful video information with FFprobe.
                </p>
              </figcaption>
            </figure>
          </li>
          <li class="down__item">
            <figure class="down__figure">
              <Icon link="/features/format-conversion.svg" />
              <figcaption class="down__caption">
                <h3 class="down__h3">Format conversion</h3>
                <p class="down__p">Convert videos between supported formats.</p>
              </figcaption>
            </figure>
          </li>
          <li class="down__item">
            <figure class="down__figure">
              <Icon link="/features/audio-extraction.svg" />
              <figcaption class="down__caption">
                <h3 class="down__h3">Audio extraction</h3>
                <p class="down__p">
                  Extract audio from video files and save it.
                </p>
              </figcaption>
            </figure>
          </li>
          <li class="down__item">
            <figure class="down__figure">
              <Icon link="/features/video-editing.svg" />
              <figcaption class="down__caption">
                <h3 class="down__h3">Trim and split</h3>
                <p class="down__p">
                  Cut videos by time range or split them into smaller parts.
                </p>
              </figcaption>
            </figure>
          </li>
        </ul>
      </section>
    </main>
    <hr style="width: 90%; margin-inline: auto; opacity: 0.6" />
    <footer class="footer">
      <div class="up__fig_01">
        <Icon link="/icons/logo.svg" />
        <div class="up__caption">Nodemediajs</div>
      </div>
      <div class="footer__texts">
        <p class="footer__p">
          A TypeScript-powered toolkit for multimedia processing in Node.js.
        </p>
        <ul class="footer__list">
          <li class="footer__item">
            <a target="_blank" href="https://github.com/abdu-selam/multi-media">
              <Icon size="1.5rem" link="/icons/github.svg" />
            </a>
          </li>
          <li class="footer__item">
            <a target="_blank" href="https://www.npmjs.com/package/nodemediajs">
              <Icon size="1.5rem" link="/icons/npm.svg" />
            </a>
          </li>
          <li class="footer__item">
            <a target="_blank"
              href="https://github.com/abdu-selam/multi-media/blob/main/LICENSE"
            >
              <Icon size="1.5rem" link="/icons/scale.svg" />
            </a>
          </li>
        </ul>
      </div>
      <hr style="width: 15rem; margin-inline: auto; opacity: 0.6" />
      <p
        style="
          font-size: 0.9rem;
          opacity: 0.8;
          text-align: center;
          padding-top: 0.5rem;
        "
      >
        &copy; {{ today }} Nodemediajs
      </p>
    </footer>
  </div>
</template>

<style scoped>
:deep(div[class*="language-"] > span.lang) {
  display: none;
}

:deep(div[class*="language-"] > .copy) {
  display: none;
}

.home {
  max-width: 1200px;
  margin: auto;
  padding: 24px;
}

.main__up {
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
  gap: 2rem;
}

@media (width >= 840px) {
  .main__up {
    grid-template-columns: 1fr 1fr;
  }
}

.up__div_01 {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
}

.main__texts {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.up__div_02 {
  width: 100%;
  overflow-x: auto;
  border: 1px solid color-mix(in srgb, var(--vp-c-text-1) 20%, transparent 80%);
  padding: 1rem;
  border-radius: 0.3rem;
}

.up__fig_01 {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.up__img_01 {
  width: 2rem;
  aspect-ratio: 1/1;
  border-radius: 50%;
}

.up__h1 {
  font-size: 2rem;
  line-height: 2.5rem;
  max-width: 30rem;
  font-weight: 800;
}

.up__closer {
  width: max-content;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

:deep(div[class*="language-"] > pre) {
  overflow-x: auto;
  margin: 0;
}

.up__install :deep(div[class*="language-"] > pre) {
  border: 1px solid color-mix(in srgb, var(--vp-c-text-1) 20%, transparent 80%);
  padding: 0.5rem 1rem;
  overflow-x: auto;
  border-radius: 0.3rem;
}

.up__btn {
  width: 100%;
}

.up__btn__link {
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
  padding: 0.5rem 1rem;
  border-radius: 0.3rem;
  transition: 0.1s linear;
  display: block;
}

.up__btn__link:hover {
  translate: -0.3rem -0.3rem;
  box-shadow: 0.2rem 0.2rem 0.1rem color-mix(in srgb, var(--vp-c-text-1) 40%, transparent 60%);
}

.main__down {
  padding-block: 2rem;
}

.down__h2 {
  font-size: 1.5rem;
  text-align: center;
}

.down__list {
  display: grid;
  gap: 0.8rem;
  place-content: center;
  padding-top: 1.5rem;
}

@media (width >= 540px) {
  .down__list {
    grid-template-columns: 1fr 1fr;
    max-width: 41rem;
    margin-inline: auto;
  }
}

@media (width >= 1200px) {
  .down__list {
    grid-template-columns: 1fr 1fr 1fr 1fr;
    max-width: 83rem;
    margin-inline: auto;
  }
}

.down__item {
  border: 1px solid color-mix(in srgb, var(--vp-c-text-1) 20%, transparent 80%);
  max-width: 20rem;
  padding: 1.2rem;
  border-radius: 0.2rem;
  transition: 0.1s;
}

.down__item:hover {
  translate: -0.4rem -0.4rem;
  box-shadow: 0.2rem 0.2rem 0.1rem color-mix(in srgb, var(--vp-c-text-1) 40%, transparent 60%);
}

.down__figure {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.down__caption {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.down__h3 {
  font-size: 1.2rem;
}

.down__p {
  font-size: 0.9rem;
  opacity: 0.8;
  line-height: 1.2rem;
}

.footer {
  padding-block: 1.5rem;
}

.footer .up__fig_01 {
  justify-content: center;
}

.footer__texts {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 0.6rem;
  padding-inline: 1rem;
  padding-block: 1.5rem;
  font-size: 0.9rem;
}

.footer__texts .footer__p {
  text-align: center;
}

.footer__list {
  display: flex;
  gap: 1rem;
}

.footer__item a:hover div {
  background: color-mix(in srgb, var(--vp-c-text-1) 70%, transparent 30%);
}

.footer__item a div {
  transition: 0.2s;
}
</style>
