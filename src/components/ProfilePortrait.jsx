const profile = {
  image: 'profile-portrait.webp?v=4',
  alt: 'Benedict Tanghal in a white shirt and black tie',
}

export default function ProfilePortrait() {
  const imageUrl = `${import.meta.env.BASE_URL}${profile.image}`

  return (
    <div className="relative mb-4 mr-4 w-[calc(100%-16px)] max-w-[420px] lg:justify-self-end">
      <div
        className="pointer-events-none absolute -bottom-4 -right-4 left-6 top-4 bg-accent opacity-90 dark:opacity-25"
        aria-hidden="true"
      />
      <div className="group relative aspect-square overflow-hidden border border-line bg-[#fefefe]">
        <img
          src={imageUrl}
          alt={profile.alt}
          width="1254"
          height="1254"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
      </div>
    </div>
  )
}
