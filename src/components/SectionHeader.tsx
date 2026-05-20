type Props = {
  label: string
  title: string
}

export default function SectionHeader({ label, title }: Props) {
  return (
    <div className="mb-12">
      <div className="font-mono text-xs text-teal-400 tracking-widest mb-3 uppercase">
        {label}
      </div>
      <h2 className="font-syne font-extrabold text-4xl text-white tracking-tight">
        {title}
      </h2>
    </div>
  )
}
