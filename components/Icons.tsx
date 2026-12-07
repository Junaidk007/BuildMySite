"use client";

import {
  faInstagram,
  faLinkedinIn,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import {
  faBolt,
  faCartShopping,
  faCheck,
  faMobileScreenButton,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import AdsClickRounded from "@mui/icons-material/AdsClickRounded";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import CheckCircleOutlineRounded from "@mui/icons-material/CheckCircleOutlineRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import CollectionsRounded from "@mui/icons-material/CollectionsRounded";
import ErrorOutlineRounded from "@mui/icons-material/ErrorOutlineRounded";
import EventAvailableRounded from "@mui/icons-material/EventAvailableRounded";
import LanguageRounded from "@mui/icons-material/LanguageRounded";
import LayersRounded from "@mui/icons-material/LayersRounded";
import MenuRounded from "@mui/icons-material/MenuRounded";
import MovieCreationRounded from "@mui/icons-material/MovieCreationRounded";
import PhoneInTalkRounded from "@mui/icons-material/PhoneInTalkRounded";
import PhotoCameraRounded from "@mui/icons-material/PhotoCameraRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import SouthEastRounded from "@mui/icons-material/SouthEastRounded";
import StorefrontRounded from "@mui/icons-material/StorefrontRounded";
import TuneRounded from "@mui/icons-material/TuneRounded";

interface IconProps {
  className?: string;
}

/* ---------------- Font Awesome Brand & Solid Icons ---------------- */

export function WhatsAppFaIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <FontAwesomeIcon
      icon={faWhatsapp}
      className={className}
      aria-hidden="true"
    />
  );
}

export function InstagramFaIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <FontAwesomeIcon
      icon={faInstagram}
      className={className}
      aria-hidden="true"
    />
  );
}

export function LinkedInFaIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <FontAwesomeIcon
      icon={faLinkedinIn}
      className={className}
      aria-hidden="true"
    />
  );
}

export function CartFaIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <FontAwesomeIcon
      icon={faCartShopping}
      className={className}
      aria-hidden="true"
    />
  );
}

export function MobileFaIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <FontAwesomeIcon
      icon={faMobileScreenButton}
      className={className}
      aria-hidden="true"
    />
  );
}

export function CheckFaIcon({ className = "h-3 w-3" }: IconProps) {
  return (
    <FontAwesomeIcon icon={faCheck} className={className} aria-hidden="true" />
  );
}

export function BoltFaIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <FontAwesomeIcon icon={faBolt} className={className} aria-hidden="true" />
  );
}

/* ---------------- Material UI Rounded Icons ---------------- */

export function ArrowOutwardMuiIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <ArrowOutwardRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function SouthEastMuiIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <SouthEastRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function MenuMuiIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <MenuRounded fontSize="inherit" className={className} aria-hidden="true" />
  );
}

export function CloseMuiIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <CloseRounded fontSize="inherit" className={className} aria-hidden="true" />
  );
}

export function PhoneMuiIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <PhoneInTalkRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function GalleryMuiIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <CollectionsRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function SearchMuiIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <SearchRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function LanguageMuiIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <LanguageRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function CalendarMuiIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <EventAvailableRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function StoreMuiIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <StorefrontRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function LayersMuiIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <LayersRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function ReelsMuiIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <MovieCreationRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function CameraMuiIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <PhotoCameraRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function ClickMuiIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <AdsClickRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function TuneMuiIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <TuneRounded fontSize="inherit" className={className} aria-hidden="true" />
  );
}

export function ErrorMuiIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <ErrorOutlineRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}

export function SuccessMuiIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <CheckCircleOutlineRounded
      fontSize="inherit"
      className={className}
      aria-hidden="true"
    />
  );
}
