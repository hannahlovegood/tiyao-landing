import { featuredMain, featuredSide } from "@/data/stories";

export function FeaturedSection() {
  return (
    <div className="flex flex-col items-start lg:flex-row gap-5 lg:gap-12">
      <div className="w-full lg:w-3/6 flex flex-col gap-1">
        {featuredMain.map((story) => (
          <div key={story.href} className="flex flex-col gap-1">
            <a
              className="no-underline hover:underline underline-offset-1 w-fit"
              href={story.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img className="rounded-md" src={story.image} alt={story.alt} />
            </a>
            <a className="no-underline" href="#">
              <span className="text-xs tracking-wider gradient-text font-extrabold underline-animation">
                {story.date}
              </span>
            </a>
            <a
              className="no-underline hover:underline underline-offset-1 w-fit"
              href={story.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <h3 className="text-base max-w-md font-medium font-sans">{story.title}</h3>
            </a>
            <div className="mt-1 text-sm leading-[1.2rem]">{story.desc}</div>
            <a href="#subscribe-form" className="text-white text-xs underline w-fit">
              订阅
            </a>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-5 h-full lg:w-fit lg:max-w-[50%]">
        {featuredSide.map((story) => (
          <div
            key={story.href}
            className="flex lg:flex-row-reverse lg:justify-end flex-row-reverse gap-6 lg:gap-2"
          >
            <div className="relative inline-block w-[65%] lg:w-[40%]">
              <a
                className="no-underline"
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {story.image && (
                  <img
                    className="rounded-md w-full h-full object-cover max-h-[190px]"
                    src={story.image}
                    alt={story.alt}
                  />
                )}
              </a>
            </div>
            <div className="w-full lg:w-[60%] h-fit">
              <a className="no-underline" href="#">
                <span className="text-sm tracking-wider gradient-text font-extrabold underline-animation">
                  {story.date}
                </span>
              </a>
              <a
                className="no-underline hover:underline underline-offset-1 w-fit"
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <h4 className="text-base max-w-md font-medium font-sans">{story.title}</h4>
              </a>
              <div className="line-clamp-3 mt-1 leading-[1.2rem] text-sm">{story.desc}</div>
              {story.sponsored ? (
                <span className="text-white text-xs underline">关于</span>
              ) : (
                <a
                  href="#subscribe-form"
                  className="text-white text-xs underline w-fit inline-block"
                >
                  订阅
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
