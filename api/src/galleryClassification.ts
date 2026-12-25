type PortfolioPhoto={id:string;title:string;summary:string;industry:string;category:string;services?:string[]};
type ProjectCategoryName=string;
function classifyProject(photo: PortfolioPhoto): ProjectCategoryName {
  const industry = photo.industry.trim().toLowerCase();
  const title = photo.title.trim().toLowerCase();
  const summary = photo.summary.trim().toLowerCase();
  const text = `${industry} ${title} ${summary}`;

  if (industry === "real estate") return "Real Estate";

  if (
    industry.includes("education") ||
    /\b(nm college|college|university|school|institute|academy)\b/i.test(text)
  ) {
    return "Educational Institutions";
  }

  if (
    industry === "finance" ||
    industry === "financial services" ||
    /\b(kotak|sbi|bandhan|rupay|hdfc|icici|lic|bank|mutual fund|insurance)\b/i.test(text)
  ) {
    return "Banking & Financial Services";
  }

  if (
    industry === "entertainment" ||
    photo.category === "podcasts" ||
    /\b(dhurandhar|toy story|prime video|zee5|netflix|hotstar|film|movie|ott|cinema|bhoot bangla)\b/i.test(
      text
    )
  ) {
    return "Entertainment, Films & TV";
  }

  if (
    industry === "jewellery & fashion" ||
    industry === "jewellery" ||
    industry === "fashion" ||
    industry === "fashion accessories" ||
    industry === "lifestyle" ||
    industry === "watches" ||
    industry === "travel & luggage" ||
    /\b(tanishq|caratlane|tbz|jockey|flipkart|jewel|fashion|apparel|saree|watch)\b/i.test(
      text
    )
  ) {
    return "Jewellery, Fashion & Retail";
  }

  if (
    industry === "fmcg" ||
    industry === "food & beverage" ||
    industry === "consumer goods" ||
    /\b(havmor|kitkat|kfc|kwality|amul|mother dairy|cadbury|ice cream|food|beverage)\b/i.test(
      text
    )
  ) {
    return "FMCG & Consumer Brands";
  }

  if (
    industry === "automotive" ||
    industry === "electronics" ||
    industry === "telecommunications" ||
    /\b(samsung|croma|tata sierra|sierra|airtel|jio|vi |vodafone|automotive|suv|electronics)\b/i.test(
      text
    )
  ) {
    return "Corporate, Electronics & Automotive";
  }

  if (
    industry === "events" ||
    industry === "trade shows" ||
    photo.category === "events" ||
    /\b(dentsu|annapoorna|india 2030|exhibition|expo|conclave|awards|katha)\b/i.test(
      text
    )
  ) {
    return "Events & Exhibitions";
  }

  return "General Brand Campaigns";
}
function isTransitMedia(photo: PortfolioPhoto): boolean {
  if (photo.id === "orange-campaign-billboard-near-kurar-metro-0c6e8ef8c485b721") {
    return false;
  }
  const services = photo.services ?? [];
  if (services.includes("transit-media") || photo.category === "transit") {
    return true;
  }
  const text = `${photo.title} ${photo.summary}`;
  return /\b(metro|station|platform|rail|train|bus shelter|airport|transit|flight|in-flight|inflight|balloon)\b/i.test(
    text
  );
}
export {classifyProject,isTransitMedia};
