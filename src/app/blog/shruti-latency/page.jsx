import { shrutiPost } from '../../../data/posts'
import Article, { articleMetadata } from '../Article'

export const metadata = articleMetadata(shrutiPost)

const replays = [
  { label: '11-second clip', runs: 5, oldMs: 1576, newMs: 81 },
  {
    label: '33 seconds, 3 × 11 s',
    runs: 3,
    oldMs: 5148,
    newMs: 179,
  },
]
const maxMs = Math.max(...replays.flatMap(({ oldMs, newMs }) => [oldMs, newMs]))

function LatencyChart() {
  return (
    <figure className="latency-chart">
      <figcaption>
        Median wait after dictation
        <span>
          From the end of capture to text handoff with TinyASR English on my PC
        </span>
      </figcaption>
      {replays.map(({ label, runs, oldMs, newMs }) => (
        <div className="replay" key={label}>
          <div className="replay-label">
            <strong>{label}</strong>
            <span>{runs} runs</span>
          </div>
          {[oldMs, newMs].map((ms, i) => (
            <div className="latency-row" key={i}>
              {i === 0 ? 'Old build' : 'New build'}
              <span className="latency-track" aria-hidden="true">
                <span style={{ width: `${(ms / maxMs) * 100}%` }} />
              </span>
              <strong>{ms.toLocaleString('en-US')} ms</strong>
            </div>
          ))}
        </div>
      ))}
    </figure>
  )
}

export default function ShrutiLatency() {
  return (
    <Article post={shrutiPost}>
      <p>
        When I let go of my dictation shortcut, I want to read what I just said.
        In the old version of{' '}
        <a href="https://github.com/divyangchauhan/Shruti">Shruti</a>, that was
        when TinyASR got its first bit of audio.
      </p>
      <p>
        I replayed an 11-second clip on my PC using TinyASR English. The old
        build took another 1.58 seconds to get the text ready. The new build
        took <strong>81 ms</strong>. That saved me 1.50 seconds on one short
        recording. Both builds gave me the same 22 words, right down to the
        punctuation.
      </p>

      <h2>Why the first word had to wait</h2>
      <p>
        There&apos;s a comment in the old TinyASR code that explains where the
        time went.
      </p>
      <pre>
        <code className="language-csharp">
          {'// Replay 32 ms blocks after Stop.'}
        </code>
      </pre>
      <p>
        TinyASR could already take audio 32 milliseconds at a time. Shruti would
        record the whole thing, wait for me to release the shortcut, then feed
        those little blocks to the model in a loop.
      </p>
      <p>
        So I moved the loop. Now Shruti puts audio in a queue as the microphone
        picks it up. A background task reads from the queue and feeds TinyASR
        while I&apos;m still talking.
      </p>
      <p>
        The cursor stays put while I speak. When I stop, Shruti checks for
        speech, lets TinyASR finish and inserts the text in one go. Shruti keeps
        a copy of the audio in memory in case it needs to retry with the full
        recording.
      </p>

      <h2>What happens if I keep talking?</h2>
      <p>
        I played the same clip three times back to back. With 33 seconds of
        audio, the old build had me waiting 5.15 seconds. The new one needed 179
        ms. That&apos;s <strong>4.97 seconds saved</strong> on that replay.
      </p>
      <LatencyChart />
      <p>
        Adding 22 seconds of speech used to add 3.57 seconds of waiting. In the
        new build, it added 98 ms. TinyASR still has to process the extra audio.
        Now it has an extra 22 seconds to do it.
      </p>

      <h2>How I measured it</h2>
      <p>
        I replayed{' '}
        <a href="https://github.com/ggml-org/whisper.cpp/blob/5ed76e9a079962f1c85cfce44edd325c27ef1f97/samples/jfk.wav">
          the 11-second speech sample from whisper.cpp
        </a>{' '}
        at speaking speed through two local Windows builds. Both ran TinyASR
        English on the same Intel Core Ultra 9 285H CPU.
      </p>
      <p>
        I started the timer when capture stopped and ended it when Shruti handed
        the text to the insertion code. That includes speech detection. I left
        out optional cleanup and the time Windows takes to put the text in
        another app.
      </p>
      <p>
        After one warm-up per build, I took the median of five runs for the
        short clip and three for the longer replay. Other tests were running on
        the PC during part of this session. The 95% figure is for the 11-second
        clip on this machine.
      </p>
    </Article>
  )
}
