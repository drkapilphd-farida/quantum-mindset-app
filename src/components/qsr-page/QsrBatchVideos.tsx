import { qsr } from '@/content/qsrPage'
import { r21FontClasses } from '@/lib/r21Fonts'
import { H2, Section } from '@/components/retreat21/ui'
import { VideoRail } from '@/components/retreat21/VideoRail'

// The videos the owner gave for the Quantum Speed Reading page, shown on /reviews too.
export function QsrBatchVideos(): React.JSX.Element {
  const { watch, eeg, podcast } = qsr
  const videos = [
    watch.wide,
    ...watch.items,
    { id: eeg.id, short: eeg.short, title: eeg.videoTitle },
    { id: podcast.id, short: podcast.short, title: podcast.videoTitle },
  ]
  return (
    <div className={`r21 ${r21FontClasses}`} lang="hi">
      <Section tone="night" labelledBy="rv-more">
        <H2 id="rv-more" className="text-center">और videos देखिए</H2>
        <VideoRail videos={videos.map((v) => ({ ...v }))} playLabel="Video चलाइए" />
      </Section>
    </div>
  )
}
