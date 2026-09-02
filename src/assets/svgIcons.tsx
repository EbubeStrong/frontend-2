import Image from "next/image";
import { assetSrc } from ".";
import type { IconProps } from "@/types/assets";

export const AirplaneInFlight = ({ fill = false, alt = "AirplaneInFlight", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=AirplaneInFlight, Fill=True.svg" : "Name=AirplaneInFlight, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const AirplaneLanding = ({ fill = false, alt = "AirplaneLanding", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=AirplaneLanding, Fill=True.svg" : "Name=AirplaneLanding, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const AirplaneTakeoff = ({ fill = false, alt = "AirplaneTakeoff", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=AirplaneTakeoff, Fill=True.svg" : "Name=AirplaneTakeoff, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const ApplePay = ({ alt = "ApplePay", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "ApplePay.svg")} width={80} height={80} alt={alt} {...props} />
);

export const ArrowDown = ({ alt = "ArrowDown", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "ArrowDown.svg")} width={40} height={59} alt={alt} {...props} />
);

export const ArrowLeftIcon = ({ alt = "ArrowLeftIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "ArrowLeftIcon.svg")} width={64} height={64} alt={alt} {...props} />
);

export const ArrowRightIcon = ({ alt = "ArrowRightIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "ArrowRightIcon.svg")} width={64} height={64} alt={alt} {...props} />
);

export const ArticleMedium = ({ fill = false, alt = "ArticleMedium", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=ArticleMedium, Fill=True.svg" : "Name=ArticleMedium, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const BadgeApproved = ({ alt = "BadgeApproved", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Badge=Approved.svg")} width={24} height={24} alt={alt} {...props} />
);

export const BadgeError = ({ alt = "BadgeError", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Badge=Error.svg")} width={26} height={26} alt={alt} {...props} />
);

export const BadgePoint = ({ alt = "BadgePoint", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Badge=Point.svg")} width={24} height={24} alt={alt} {...props} />
);

export const BadgeRefresh = ({ alt = "BadgeRefresh", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Badge=Refresh.svg")} width={26} height={26} alt={alt} {...props} />
);

export const BadgeWaiting = ({ alt = "BadgeWaiting", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Badge=Waiting.svg")} width={26} height={26} alt={alt} {...props} />
);

export const BadgeWarning = ({ alt = "BadgeWarning", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Badge=Warning.svg")} width={24} height={24} alt={alt} {...props} />
);

export const BedIcon = ({ alt = "BedIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "BedIcon.svg")} width={128} height={128} alt={alt} {...props} />
);

export const Bell = ({ fill = false, alt = "Bell", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Bell, Fill=True.svg" : "Name=Bell, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const BuildingApartment = ({ fill = false, alt = "BuildingApartment", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=BuildingApartment, Fill=True.svg" : "Name=BuildingApartment, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Bulletselection = ({ fill = false, alt = "Bulletselection", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Bulletselection, Fill=True.svg" : "Name=Bulletselection, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const BundleIcon = ({ alt = "BundleIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "BundleIcon.svg")} width={79} height={92} alt={alt} {...props} />
);

export const BundleSmallIcon = ({ alt = "BundleSmallIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "BundleSmallIcon.svg")} width={128} height={128} alt={alt} {...props} />
);

export const CalendarBlank = ({ alt = "CalendarBlank", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Name=CalendarBlank, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const CalendarIcon = ({ alt = "CalendarIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "CalendarIcon.svg")} width={48} height={48} alt={alt} {...props} />
);

export const CaretDown = ({ alt = "CaretDown", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Name=CaretDown, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const CaretUp = ({ alt = "CaretUp", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Name=CaretUp, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Chartpie = ({ fill = false, alt = "Chartpie", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Chartpie, Fill=True.svg" : "Name=Chartpie, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const ChatIcon = ({ alt = "ChatIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "ChatIcon.svg")} width={82} height={82} alt={alt} {...props} />
);

export const ChatsCircle = ({ fill = false, alt = "ChatsCircle", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=ChatsCircle, Fill=True.svg" : "Name=ChatsCircle, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const CheckCircle = ({ fill = false, alt = "CheckCircle", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=CheckCircle, Fill=True.svg" : "Name=CheckCircle, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const CheckSquare = ({ fill = false, alt = "CheckSquare", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=CheckSquare, Fill=True.svg" : "Name=CheckSquare, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const CheckedIcon = ({ alt = "CheckedIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "checkedIcon.svg")} width={16} height={16} alt={alt} {...props} />
);

export const CheckmarkIcon = ({ alt = "CheckmarkIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "CheckmarkIcon.svg")} width={32} height={32} alt={alt} {...props} />
);

export const Clock = ({ fill = false, alt = "Clock", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Clock, Fill=True.svg" : "Name=Clock, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Coins = ({ fill = false, alt = "Coins", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Coins, Fill=True.svg" : "Name=Coins, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Copy = ({ alt = "Copy", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Name=Copy, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Copyright = ({ fill = false, alt = "Copyright", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Copyright, Fill=True.svg" : "Name=Copyright, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const CopyrightIcon = ({ alt = "CopyrightIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "CopyrightIcon.svg")} width={48} height={48} alt={alt} {...props} />
);

export const DropdownArrow = ({ alt = "DropdownArrow", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "DropdownArrow.svg")} width={26} height={14} alt={alt} {...props} />
);

export const Envelope = ({ fill = false, alt = "Envelope", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Envelope, Fill=True.svg" : "Name=Envelope, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const EnvelopeOpen = ({ fill = false, alt = "EnvelopeOpen", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=EnvelopeOpen, Fill=True.svg" : "Name=EnvelopeOpen, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const ExperienceIcon = ({ alt = "ExperienceIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "ExperienceIcon.svg")} width={128} height={128} alt={alt} {...props} />
);

export const Eye = ({ fill = false, alt = "Eye", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Eye, Fill=True.svg" : "Name=Eye, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const EyeSlash = ({ fill = false, alt = "EyeSlash", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=EyeSlash, Fill=True.svg" : "Name=EyeSlash, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const FacebookIcon = ({ alt = "FacebookIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "FacebookIcon.svg")} width={48} height={48} alt={alt} {...props} />
);

export const FacebookLogo = ({ fill = false, alt = "FacebookLogo", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=FacebookLogo, Fill=True.svg" : "Name=FacebookLogo, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const File = ({ alt = "File", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Name=File, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const FileText = ({ fill = false, alt = "FileText", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=FileText, Fill=True.svg" : "Name=FileText, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const FullStar = ({ alt = "FullStar", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "fullStar.svg")} width={20} height={18} alt={alt} {...props} />
);

export const Gear = ({ fill = false, alt = "Gear", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Gear, Fill=True.svg" : "Name=Gear, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const GenderFemale = ({ alt = "GenderFemale", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Name=GenderFemale.svg")} width={24} height={24} alt={alt} {...props} />
);

export const GenderMale = ({ alt = "GenderMale", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Name=GenderMale.svg")} width={24} height={24} alt={alt} {...props} />
);

export const GooglePay = ({ alt = "GooglePay", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "GooglePay.svg")} width={80} height={80} alt={alt} {...props} />
);

export const Group322 = ({ alt = "Group322", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Name=Group 322, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Group323 = ({ alt = "Group323", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Name=Group 323, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const HalfStar = ({ alt = "HalfStar", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "halfStar.svg")} width={22} height={22} alt={alt} {...props} />
);

export const Home = ({ alt = "Home", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "home.svg")} width={22} height={22} alt={alt} {...props} />
);

export const HouseLine = ({ fill = false, alt = "HouseLine", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=HouseLine, Fill=True.svg" : "Name=HouseLine, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const ImageSquare = ({ fill = false, alt = "ImageSquare", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=ImageSquare, Fill=True.svg" : "Name=ImageSquare, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const InstagramIcon = ({ alt = "InstagramIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "InstagramIcon.svg")} width={48} height={48} alt={alt} {...props} />
);

export const InstagramLogo = ({ fill = false, alt = "InstagramLogo", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=InstagramLogo, Fill=True.svg" : "Name=InstagramLogo, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Island = ({ fill = false, alt = "Island", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Island, Fill=True.svg" : "Name=Island, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Linechart = ({ fill = false, alt = "Linechart", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Linechart, Fill=True.svg" : "Name=Linechart, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const LinkedinIcon = ({ alt = "LinkedinIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "LinkedinIcon.svg")} width={48} height={48} alt={alt} {...props} />
);

export const LinkedinLogo = ({ fill = false, alt = "LinkedinLogo", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=LinkedinLogo, Fill=True.svg" : "Name=LinkedinLogo, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const List = ({ fill = false, alt = "List", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=List, Fill=True.svg" : "Name=List, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const ListHeart = ({ fill = false, alt = "ListHeart", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=ListHeart, Fill=True.svg" : "Name=ListHeart, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const ListStar = ({ fill = false, alt = "ListStar", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=ListStar, Fill=True.svg" : "Name=ListStar, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const LocationPinIcon = ({ alt = "LocationPinIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "LocationPinIcon.svg")} width={64} height={64} alt={alt} {...props} />
);

export const LockKey = ({ fill = false, alt = "LockKey", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=LockKey, Fill=True.svg" : "Name=LockKey, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const LoveDefault = ({ alt = "LoveDefault", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "love=Default.svg")} width={26} height={26} alt={alt} {...props} />
);

export const LoveYellow = ({ alt = "LoveYellow", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "love=yellow.svg")} width={24} height={24} alt={alt} {...props} />
);

export const MagnifyingGlass = ({ fill = false, alt = "MagnifyingGlass", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=MagnifyingGlass, Fill=True.svg" : "Name=MagnifyingGlass, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const MapPin = ({ fill = false, alt = "MapPin", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=MapPin, Fill=True.svg" : "Name=MapPin, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Money = ({ fill = false, alt = "Money", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Money, Fill=True.svg" : "Name=Money, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Notification3IconlyPro = ({ fill = false, alt = "Notification3IconlyPro", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Notification 3 - Iconly Pro, Fill=True.svg" : "Name=Notification 3 - Iconly Pro, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const NotificationBell = ({ alt = "NotificationBell", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "notification-bell.svg")} width={32} height={32} alt={alt} {...props} />
);

export const PaperPlaneTilt = ({ fill = false, alt = "PaperPlaneTilt", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=PaperPlaneTilt, Fill=True.svg" : "Name=PaperPlaneTilt, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Paperclip = ({ fill = false, alt = "Paperclip", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Paperclip, Fill=True.svg" : "Name=Paperclip, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Paypal = ({ alt = "Paypal", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Paypal.svg")} width={80} height={80} alt={alt} {...props} />
);

export const PencilSimpleLine = ({ fill = false, alt = "PencilSimpleLine", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=PencilSimpleLine, Fill=True.svg" : "Name=PencilSimpleLine, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const PlaneButton = ({ alt = "PlaneButton", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Plane Button.svg")} width={120} height={203} alt={alt} {...props} />
);

export const PlaneIcon = ({ alt = "PlaneIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "PlaneIcon.svg")} width={128} height={128} alt={alt} {...props} />
);

export const PlaneInboundIcon = ({ alt = "PlaneInboundIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "PlaneInboundIcon.svg")} width={48} height={48} alt={alt} {...props} />
);

export const PlaneOutboundIcon = ({ alt = "PlaneOutboundIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "PlaneOutboundIcon.svg")} width={48} height={45} alt={alt} {...props} />
);

export const Plus = ({ fill = false, alt = "Plus", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Plus, Fill=True.svg" : "Name=Plus, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Question = ({ fill = false, alt = "Question", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Question, Fill=True.svg" : "Name=Question, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Receipt = ({ fill = false, alt = "Receipt", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Receipt, Fill=True.svg" : "Name=Receipt, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const RootsNRoutes = ({ alt = "roots-n-routes", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "roots-n-routes.svg")} width={183} height={33} alt={alt} {...props} />
);

export const SealCheck = ({ fill = false, alt = "SealCheck", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=SealCheck, Fill=True.svg" : "Name=SealCheck, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const SearchButtonIcon = ({ alt = "SearchButtonIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "SearchButtonIcon.svg")} width={48} height={48} alt={alt} {...props} />
);

export const SearchIcon = ({ alt = "SearchIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "SearchIcon.svg")} width={80} height={80} alt={alt} {...props} />
);

export const ServiceProvider = ({ fill = false, alt = "ServiceProvider", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Service Provider, Fill=True.svg" : "Name=Service Provider, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Shieldalert = ({ fill = false, alt = "Shieldalert", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Shieldalert, Fill=True.svg" : "Name=Shieldalert, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const ShoppingCart = ({ fill = false, alt = "ShoppingCart", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=ShoppingCart, Fill=True.svg" : "Name=ShoppingCart, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const SignOut = ({ fill = false, alt = "SignOut", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=SignOut, Fill=True.svg" : "Name=SignOut, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const SketchLogo = ({ fill = false, alt = "SketchLogo", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=SketchLogo, Fill=True.svg" : "Name=SketchLogo, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Stripe = ({ alt = "Stripe", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Stripe.svg")} width={80} height={80} alt={alt} {...props} />
);

export const Ticket = ({ fill = false, alt = "Ticket", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Ticket, Fill=True.svg" : "Name=Ticket, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const ToggleLeft = ({ fill = false, alt = "ToggleLeft", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=ToggleLeft, Fill=True.svg" : "Name=ToggleLeft, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const ToggleOn = ({ fill = false, alt = "ToggleOn", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=ToggleOn, Fill=True.svg" : "Name=ToggleOn, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const ToggleRight = ({ fill = false, alt = "ToggleRight", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=ToggleRight, Fill=True.svg" : "Name=ToggleRight, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Trash = ({ fill = false, alt = "Trash", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Trash, Fill=True.svg" : "Name=Trash, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const Trophy = ({ alt = "Trophy", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "Name=Trophy, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const TwitterIcon = ({ alt = "TwitterIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "TwitterIcon.svg")} width={48} height={48} alt={alt} {...props} />
);

export const UserCheck = ({ fill = false, alt = "UserCheck", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=UserCheck, Fill=True.svg" : "Name=UserCheck, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const UserCircleCheck = ({ fill = false, alt = "UserCircleCheck", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=UserCircleCheck, Fill=True.svg" : "Name=UserCircleCheck, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const UsersThree = ({ fill = false, alt = "UsersThree", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=UsersThree, Fill=True.svg" : "Name=UsersThree, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const VacationBundleIcon = ({ alt = "VacationBundleIcon", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", "VacationBundleIcon.svg")} width={194} height={228} alt={alt} {...props} />
);

export const Wallet = ({ fill = false, alt = "Wallet", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=Wallet, Fill=True.svg" : "Name=Wallet, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const XCircle = ({ fill = false, alt = "XCircle", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=XCircle, Fill=True.svg" : "Name=XCircle, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

export const XLogo = ({ fill = false, alt = "XLogo", ...props }: IconProps) => (
  <Image src={assetSrc("svgIcons", fill ? "Name=XLogo, Fill=True.svg" : "Name=XLogo, Fill=False.svg")} width={24} height={24} alt={alt} {...props} />
);

