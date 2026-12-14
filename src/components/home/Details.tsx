
import { useState } from 'react';
import '../../font.css';

const Details = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="w-full h-auto">
      <div className="text-[#475467] flex flex-col justify-center px-5 sm:px-20 space-y-6 py-5 md:py-12 items-center text-left container m-auto">

        {/* Always Visible Content */}
        <p className="text-p-mobile md:text-p-desktop font-[Proxima-Nova-Regular]">
          Explore a world of possibilities by browsing profiles tailored to your preferences. Whether you value shared interests, cultural alignment, or specific life goals, our advanced filters make it simple to discover compatible partners. Start your journey to finding a meaningful connection today.
        </p>

        {/* Read More Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-[#007EAF] text-white px-6 py-2 rounded-md font-semibold hover:bg-[#00658c] transition-all duration-300"
        >
          {isExpanded ? 'Read Less' : 'Read More'}
        </button>

        {/* Expandable Content */}
        {isExpanded && (
          <div className="w-full flex flex-col space-y-6">

            <div>
              <p className="font-bold text-p-mobile md:text-p-desktop text-[#007EAF] mb-5">
                Find Your Perfect Match with One of the Best Matrimonial Sites in Australia
              </p>

              <p className="text-p-mobile md:text-p-desktop font-[Proxima-Nova-Regular]">
                Finding the right life partner is an important journey, and choosing the right platform can make all the difference. Wedlock is an Australian matrimony service that helps singles across Australia connect with partners who share their values, cultural background, interests, and intentions for marriage.
              </p>
            </div>

            <p className="text-p-mobile md:text-p-desktop font-[Proxima-Nova-Regular]">
              As one of the <span className="font-bold">Best Matrimonial Sites Australia</span> has to offer, Wedlock gives people who are looking to marry a straightforward place to start. Whether you are a professional living in Sydney, Melbourne, Brisbane, Perth, or another Australian city, you can explore profiles and find matches that fit your preferences. Among Australian matrimonial sites, Wedlock is one built here, for the communities who live here.
            </p>

            <p className="text-p-mobile md:text-p-desktop font-[Proxima-Nova-Regular]">
              For anyone searching reliable <span className="font-bold">Indian Matrimonial Sites</span>, Wedlock brings together Indian singles living in Australia who want a partner with shared traditions, family values, and cultural understanding. Detailed search filters and daily match suggestions make it easier to find a marriage partner in Australia online and reach people whose expectations match your own.
            </p>

            <p className="text-p-mobile md:text-p-desktop font-[Proxima-Nova-Regular]">
              If you are comparing the <span className="font-bold">Best Matrimonial Sites</span> to begin your search, Wedlock is an accessible way to take the next step. Among marriage sites in Australia, it costs nothing to join. Create your profile, explore matches, and start a connection that could lead somewhere lasting.
            </p>

          </div>
        )}

      </div>
    </div>
  );
};

export default Details;
