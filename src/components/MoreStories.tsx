import { categories } from "@/data/stories";

export default function MoreStories() {
  return (
    <>
      <h3 className="text-[1.875rem] font-semibold my-3 cursor-pointer">更多条目</h3>
      <div className="max-w-full flex flex-col items-start gap-5">
        {categories.map((category) => (
          <div key={category.slug} className="w-full">
            <a className="no-underline hover:underline underline-offset-2" href={"#" + category.slug}>
              <span className="tracking-wider gradient-text underline-animation">{category.name}</span>
            </a>
            <div className="relative">
              <div
                id={category.slug}
                className="flex-col min-[480px]:flex-row items-center flex min-[480px]:whitespace-nowrap min-[480px]:overflow-x-auto py-2 gap-3"
              >
                {category.cards.map((card, index) => (
                  <div key={card.href + index} className="w-full min-[480px]:w-auto min-[480px]:flex-shrink-0">
                    <div className="relative inline-block h-[400px] w-full min-[480px]:w-[300px] min-[480px]:h-[210px] lg:w-[315px] lg:h-[225px]">
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        className="no-underline hover:underline underline-offset-1 w-fit"
                        href={card.href}
                      >
                        {card.image ? (
                          <img className="rounded-md w-full h-full object-cover" src={card.image} alt={card.alt} />
                        ) : (
                          <div className="bg-neutral-900 rounded-md w-full h-full" />
                        )}
                      </a>
                      <div className="absolute w-full bottom-0 left-0 bg-black/75 text-white p-2 h-[35%] justify-center flex flex-col whitespace-normal">
                        <a className="no-underline" href={"#" + category.slug}>
                          <span className="text-xs tracking-wider gradient-text font-extrabold">{card.dateLine}</span>
                        </a>
                        <a
                          className="no-underline hover:underline underline-offset-1 w-fit line-clamp-2 leading-[1.25rem]"
                          target="_blank"
                          rel="noopener noreferrer"
                          href={card.href}
                        >
                          {card.title}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
