import { PromptDetailPage } from '@/features/prompts/components/PromptDetailPage'

export default function PromptDetail({ params }: { params: { id: string } }) {
  return <PromptDetailPage promptId={params.id} />
}
