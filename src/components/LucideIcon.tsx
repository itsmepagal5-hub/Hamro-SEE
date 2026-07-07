import * as Icons from "lucide-react";

interface LucideIconProps {
  name: string;
  className?: string;
}

export default function LucideIcon({ name, className = "" }: LucideIconProps) {
  // Safe mapping of our custom key to Lucide icon components
  const nameLower = name.toLowerCase();
  
  if (nameLower === "biotech" || nameLower === "science" || nameLower === "atom") {
    return <Icons.Atom className={className} />;
  }
  if (nameLower === "calculate" || nameLower === "calculator" || nameLower === "math") {
    return <Icons.Calculator className={className} />;
  }
  if (nameLower === "language" || nameLower === "languages" || nameLower === "english") {
    return <Icons.Languages className={className} />;
  }
  if (nameLower === "bookopen" || nameLower === "nepali") {
    return <Icons.BookOpen className={className} />;
  }
  if (nameLower === "functions" || nameLower === "sigma" || nameLower === "optional-math") {
    return <Icons.Sigma className={className} />;
  }
  if (nameLower === "computer" || nameLower === "cpu" || nameLower === "laptop") {
    return <Icons.Cpu className={className} />;
  }
  if (nameLower === "public" || nameLower === "globe" || nameLower === "social") {
    return <Icons.Globe className={className} />;
  }
  if (nameLower === "clock") {
    return <Icons.Clock className={className} />;
  }
  if (nameLower === "quiz") {
    return <Icons.HelpCircle className={className} />;
  }
  if (nameLower === "trending_up" || nameLower === "trending") {
    return <Icons.TrendingUp className={className} />;
  }
  if (nameLower === "bell") {
    return <Icons.Bell className={className} />;
  }
  if (nameLower === "bookmark") {
    return <Icons.Bookmark className={className} />;
  }
  if (nameLower === "person" || nameLower === "user") {
    return <Icons.User className={className} />;
  }
  if (nameLower === "home") {
    return <Icons.Home className={className} />;
  }
  if (nameLower === "search") {
    return <Icons.Search className={className} />;
  }

  // Fallback to a generic icon if name doesn't match
  const LucideIconComp = (Icons as any)[name] || Icons.Book;
  return <LucideIconComp className={className} />;
}
