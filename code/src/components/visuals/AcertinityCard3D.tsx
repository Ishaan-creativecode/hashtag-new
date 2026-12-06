"use client";
import { CardBody, CardContainer, CardItem } from "../ui/3d-card";
import { Link } from "react-router-dom";

export default function ThreeDCardDemo(props: any) {
  const { image, header, desc, readTime, id } = props;

  return (
    <div className="relative w-full max-w-[30rem]">
      <CardContainer className="inter-var w-full">
        <CardBody className="xp-window relative group/card w-full sm:w-[30rem] h-auto transition-all duration-300">
          {/* XP Titlebar */}
          <div className="xp-titlebar">
            <span className="font-display text-xs font-bold truncate">
              {header}
            </span>
            <div className="flex items-center gap-1 flex-shrink-0">
              <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
              <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
            </div>
          </div>

          <div className="p-6 bg-[#faf7ee] text-[#111111] halftone-dots-dark">
            <CardItem
              translateZ="40"
              className="text-2xl font-display font-bold text-[#111111] leading-tight"
            >
              {id ? (
                <Link to={`/blogs/${id}`} className="hover:text-[#6d28d9] transition-colors">
                  {header}
                </Link>
              ) : (
                header
              )}
            </CardItem>

            <CardItem translateZ="70" className="w-full mt-4">
              {id ? (
                <Link to={`/blogs/${id}`} className="block border-2 border-[#111111] shadow-pixel overflow-hidden bg-white">
                  <img
                    src={`${image}`}
                    height="1000"
                    width="1000"
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                    alt={header}
                  />
                </Link>
              ) : (
                <div className="border-2 border-[#111111] shadow-pixel overflow-hidden bg-white">
                  <img
                    src={`${image}`}
                    height="1000"
                    width="1000"
                    className="h-56 w-full object-cover"
                    alt={header}
                  />
                </div>
              )}
            </CardItem>

            <CardItem
              as="p"
              translateZ="40"
              className="text-[#333333] text-sm font-body mt-4 leading-relaxed"
            >
              {desc}
            </CardItem>

            <div className="flex justify-between items-center mt-8 pt-4 border-t-2 border-[#111111]/15">
              <CardItem
                translateZ={20}
                className="px-2.5 py-1 bg-[#6d28d9] text-[#e5ff00] border border-[#111111] font-retro text-[10px] font-bold"
              >
                {readTime}
              </CardItem>
              {id ? (
                <CardItem
                  translateZ={20}
                  as={Link}
                  to={`/blogs/${id}`}
                  className="btn-primary px-4 py-2 text-[11px]"
                >
                  {"Read Story ->"}
                </CardItem>
              ) : (
                <CardItem
                  translateZ={20}
                  as="button"
                  className="btn-primary px-4 py-2 text-[11px]"
                >
                  {"Read Story ->"}
                </CardItem>
              )}
            </div>
          </div>
        </CardBody>
      </CardContainer>
    </div>
  );
}
