"use client";
import { placeholderBlogs } from "@/data/blogs";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCards from "./BlogCards";
import SwiperCarousel from "@/components/ui/SwiperCarousel";


const BlogSection = () => {
  return (
    <>
      <SectionHeading
        title="The Roots Blog"
        description="Stay updated with Nigeria's rich cultural diversity and popular vacation hot spots"
        buttonText="Explore all listings"
      />
    <div className="px-4 md:pr-0 md:pl-12.5 lg:pl-15 py-5 md:py-7 lg:py-10 mb-18 deals-section overflow-visible">
      <SwiperCarousel
        items={placeholderBlogs}
        spaceBetween={24}
        className="w-full deals-section-swiper overflow-visible"
        slideClassName="sm:w-[21.275rem]! md:w-104! lg:w-104!"
        renderItem={(blog) => {
          return (
            <BlogCards
              image={blog.image}
              title={blog.title}
              description={blog.description}
              ctaText={blog.ctaText}
              ctaHref={blog.ctaHref}
            />
          );
        }}
      />
    </div>
    </>
  );
};

export default BlogSection;
