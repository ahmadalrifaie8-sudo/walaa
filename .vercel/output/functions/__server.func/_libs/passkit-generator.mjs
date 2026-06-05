import { Buffer } from "node:buffer";
import * as path from "node:path";
import path__default from "node:path";
import { J as Joi } from "./joi.mjs";
import { Readable } from "node:stream";
import { t as toArray } from "./do-not-zip.mjs";
import { promises } from "node:fs";
import { f as forge } from "./node-forge.mjs";
import { EOL } from "node:os";
const Barcode = Joi.object().keys({
  altText: Joi.string(),
  messageEncoding: Joi.string().default("iso-8859-1"),
  format: Joi.string().required().regex(/(PKBarcodeFormatQR|PKBarcodeFormatPDF417|PKBarcodeFormatAztec|PKBarcodeFormatCode128)/, "barcodeType"),
  message: Joi.string().required()
});
const Beacon = Joi.object().keys({
  major: Joi.number().integer().min(0).max(65535),
  minor: Joi.number().integer().min(0).max(65535),
  proximityUUID: Joi.string().required(),
  relevantText: Joi.string()
});
const Location$1 = Joi.object().keys({
  altitude: Joi.number(),
  latitude: Joi.number().required(),
  longitude: Joi.number().required(),
  relevantText: Joi.string()
});
const RGB_HEX_COLOR_REGEX = /(?:\#[a-fA-F0-9]{3,6}|rgb\(\s*(?:[01]?[0-9][0-9]?|2[0-4][0-9]|25[0-5])\s*,\s*(?:[01]?[0-9][0-9]?|2[0-4][0-9]|25[0-5])\s*,\s*(?:[01]?[0-9][0-9]?|2[0-4][0-9]|25[0-5])\s*\))/;
const URL_REGEX = /https?:\/\/(?:[a-z0-9]+\.?)+(?::\d{2,})?(?:\/[\S]+)*/;
const CurrencyAmount = Joi.object().keys({
  currencyCode: Joi.string(),
  amount: Joi.string()
});
const EventDateInfo = Joi.object().keys({
  date: Joi.string().isoDate(),
  ignoreTimeComponents: Joi.boolean(),
  timeZone: Joi.string(),
  /**
   * @iOSVersion 18.1
   *
   * Indicates that the time was not announced yet.
   * Leads to showing "TBA" in the UI when `date` is set.
   * Setting `ignoreTimeComponents` to true, has higher priority
   * over this property.
   *
   * When both `date` and `semantics.eventStartDate` are unset,
   * `Date: TBA` will be shown in the UI.
   */
  unannounced: Joi.boolean(),
  /**
   * @iOSVersion 18.1
   *
   * Indicates that the time of the event has not been determined yet.
   * Leads to showing "TBD" in the UI when `date` is set.
   * Setting `ignoreTimeComponents` to true, has higher priority
   * over this property.
   *
   * This property has higher priority over `unannounced`.
   *
   * When both `date` and `semantics.eventStartDate` are unset,
   * `Date: TBD` will be shown in the UI.
   */
  undetermined: Joi.boolean()
});
const Location = Joi.object().keys({
  latitude: Joi.number().required(),
  longitude: Joi.number().required()
});
const PersonNameComponents = Joi.object().keys({
  givenName: Joi.string(),
  familyName: Joi.string(),
  middleName: Joi.string(),
  namePrefix: Joi.string(),
  nameSuffix: Joi.string(),
  nickname: Joi.string(),
  phoneticRepresentation: Joi.string()
});
const Seat = Joi.object().keys({
  seatSection: Joi.string(),
  seatRow: Joi.string(),
  seatNumber: Joi.string(),
  seatIdentifier: Joi.string(),
  seatType: Joi.string(),
  seatDescription: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  seatAisle: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  seatLevel: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  seatSectionColor: Joi.string().regex(RGB_HEX_COLOR_REGEX)
});
const WifiNetwork = Joi.object().keys({
  password: Joi.string().required(),
  ssid: Joi.string().required()
});
const Semantics = Joi.object().keys({
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  admissionLevel: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  admissionLevelAbbreviation: Joi.string(),
  airlineCode: Joi.string(),
  artistIDs: Joi.array().items(Joi.string()),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  albumIDs: Joi.array().items(Joi.string()),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  airplay: Joi.array().items({
    airplayDeviceGroupToken: Joi.string()
  }),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  attendeeName: Joi.string(),
  awayTeamAbbreviation: Joi.string(),
  awayTeamLocation: Joi.string(),
  awayTeamName: Joi.string(),
  /**
   * @iOSVersion 18
   *
   * Additional ticket attributes that other tags or keys in the pass don’t include.
   * Use this key for any type of event ticket.
   */
  additionalTicketAttributes: Joi.string(),
  balance: CurrencyAmount,
  /**
   * A group number for boarding.
   * Use this key for any type of boarding pass.
   */
  boardingGroup: Joi.string(),
  /**
   * A sequence number for boarding.
   * Use this key for any type of boarding pass.
   */
  boardingSequenceNumber: Joi.string(),
  /**
   * @iOSVersion 26
   *
   * A zone number for boarding. Don't include the word _zone_.
   */
  boardingZone: Joi.string(),
  /**
   * The number of the passenger car.
   * A train car is also called a carriage, wagon, coach, or bogie in some countries.
   * Use this key only for a train or other rail boarding pass.
   */
  carNumber: Joi.string(),
  confirmationNumber: Joi.string(),
  currentArrivalDate: Joi.string(),
  currentBoardingDate: Joi.string(),
  currentDepartureDate: Joi.string(),
  /**
   * The IATA airport code for the departure airport, such as `MPM` or `LHR`.
   * Use this key only for airline boarding passes.
   */
  departureAirportCode: Joi.string(),
  /**
   * The full name of the departure airport, such as `Maputo International Airport`.
   * Use this key only for airline boarding passes.
   */
  departureAirportName: Joi.string(),
  /**
   * @iOSVersion 26
   *
   * The name of the departure city to display on the boarding pass, such as London or Shanghai.
   */
  departureCityName: Joi.string(),
  /**
   * The gate number or letters of the departure gate, such as 1A. Don’t include the word gate.
   */
  departureGate: Joi.string(),
  /**
   * An object that represents the geographic coordinates of the transit departure location,
   * suitable for display on a map.
   * If possible, use precise locations, which are more useful to travelers;
   * for example, the specific location of an airport gate.
   *
   * Use this key for any type of boarding pass.
   */
  departureLocation: Location,
  departureLocationDescription: Joi.string(),
  departurePlatform: Joi.string(),
  departureStationName: Joi.string(),
  departureTerminal: Joi.string(),
  /**
   * @iOSVersion 26
   *
   * A list of security programs that exist at the departure location. This only shows in the UI if a program is in `passengerEligibleSecurityPrograms` and at least one of `departureLocationSecurityPrograms` or `destinationLocationSecurityPrograms`
   */
  departureLocationSecurityPrograms: Joi.array().items(Joi.string().regex(/(PKTransitSecurityProgramTSAPreCheck|PKTransitSecurityProgramTSAPreCheckTouchlessID|PKTransitSecurityProgramOSS|PKTransitSecurityProgramITI|PKTransitSecurityProgramITD|PKTransitSecurityProgramGlobalEntry|PKTransitSecurityProgramCLEAR)/)),
  /**
   * @iOSVersion 26
   *
   * The time zone of the departure location, such as America/Chicago. See the IANA Time Zone Database for the full list of supported time zones.
   */
  departureLocationTimeZone: Joi.string(),
  destinationAirportCode: Joi.string(),
  destinationAirportName: Joi.string(),
  /**
   * @iOSVersion 26
   *
   * The name of the destination city to display on the boarding pass, such as London or Shanghai.
   */
  destinationCityName: Joi.string(),
  destinationGate: Joi.string(),
  destinationLocation: Location,
  destinationLocationDescription: Joi.string(),
  destinationPlatform: Joi.string(),
  destinationStationName: Joi.string(),
  destinationTerminal: Joi.string(),
  /**
   * @iOSVersion 26
   *
   * A list of security programs the passenger is eligible for. This only shows in the UI if a program is in passengerEligibleSecurityPrograms and at least one of departureLocationSecurityPrograms or destinationLocationSecurityPrograms.
   */
  destinationLocationSecurityPrograms: Joi.array().items(Joi.string().regex(/(PKTransitSecurityProgramTSAPreCheck|PKTransitSecurityProgramTSAPreCheckTouchlessID|PKTransitSecurityProgramOSS|PKTransitSecurityProgramITI|PKTransitSecurityProgramITD|PKTransitSecurityProgramGlobalEntry|PKTransitSecurityProgramCLEAR)/)),
  /**
   * @iOSVersion 26
   *
   * The time zone of the destination location, such as America/Los_Angeles. See the IANA Time Zone Database for the full list of supported time zones.
   */
  destinationLocationTimeZone: Joi.string(),
  duration: Joi.number(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  entranceDescription: Joi.string(),
  eventEndDate: Joi.string(),
  eventName: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   *
   * Shows a message in the live activity
   * when the activity starts.
   */
  eventLiveMessage: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout).
   *
   * Can be used as an alternative way to
   * show show start date, with more control
   * on time and timeZone details and as
   * a way to show the event guide, both
   * instead of `eventStartDate`.
   */
  eventStartDateInfo: EventDateInfo,
  eventStartDate: Joi.string(),
  eventType: Joi.string().regex(/(PKEventTypeGeneric|PKEventTypeLivePerformance|PKEventTypeMovie|PKEventTypeSports|PKEventTypeConference|PKEventTypeConvention|PKEventTypeWorkshop|PKEventTypeSocialGathering)/),
  flightCode: Joi.string(),
  flightNumber: Joi.number(),
  genre: Joi.string(),
  homeTeamAbbreviation: Joi.string(),
  homeTeamLocation: Joi.string(),
  homeTeamName: Joi.string(),
  /**
   * @iOSVersion 26
   *
   * An optional boolean that indicates whether the passenger's international documents are verified. If set to `true` Wallet displays the badge on the boarding pass with the value from `internationalDocumentsVerifiedDeclarationName`.
   */
  internationalDocumentsAreVerified: Joi.boolean(),
  /**
   * @iOSVersion 26
   *
   * The name of the declaration given once the passenger's international documents are verified. Examples include `DOCS OK` or `Travel Ready`. If `internationalDocumentsAreVerified` is true, Wallet displays a badge on the boarding pass with this value.
   */
  internationalDocumentsVerifiedDeclarationName: Joi.string(),
  /**
   * The abbreviated league name for a sports event. Use this key only for a sports event ticket.
   */
  leagueAbbreviation: Joi.string(),
  /**
   * The unabbreviated league name for a sports event. Use this key only for a sports event ticket.
   */
  leagueName: Joi.string(),
  /**
   * @iOSVersion 26
   *
   * The MapKit Place IDs that reference the transit provider lounge locations. For more information, see [Identifying unique locations with Place IDs](https://developer.apple.com/documentation/MapKit/identifying-unique-locations-with-place-ids)
   */
  loungePlaceIDs: Joi.array().items(Joi.string()),
  /**
   * The name of a frequent flyer or loyalty program.
   * Use this key for any type of boarding pass.
   */
  membershipProgramName: Joi.string(),
  /**
   * The ticketed passenger’s frequent flyer or loyalty number.
   * Use this key for any type of boarding pass.
   */
  membershipProgramNumber: Joi.string(),
  /**
   * @iOSVersion 26
   *
   * The ticketed passenger’s frequent flyer or loyalty program status.
   * Use this key for any type of boarding pass.
   */
  membershipProgramStatus: Joi.string(),
  originalArrivalDate: Joi.string(),
  originalBoardingDate: Joi.string(),
  originalDepartureDate: Joi.string(),
  /**
   * An object that represents the name of the passenger.
   * Use this key for any type of boarding pass.
   */
  passengerName: PersonNameComponents,
  /**
   * @iOSVersion 26
   *
   * An array of airline-specific SSRs (Special Service Requests) that apply to the ticketed passenger.
   */
  passengerAirlineSSRs: Joi.array().items(Joi.string()),
  /**
   * @iOSVersion 26
   *
   * A list of capabilities the passenger has. Only use this key for airline boarding passes.
   */
  passengerCapabilities: Joi.array().items(Joi.string().regex(/(PKPassengerCapabilityPreboarding|PKPassengerCapabilityPriorityBoarding|PKPassengerCapabilityCarryon|PKPassengerCapabilityPersonalItem)/)),
  /**
   * @iOSVersion 26
   *
   * A list of security programs the passenger is eligible for. This only shows in the UI if a program is in `passengerEligibleSecurityPrograms` and at least one of `departureLocationSecurityPrograms` or `destinationLocationSecurityPrograms`.
   */
  passengerEligibleSecurityPrograms: Joi.array().items(Joi.string().regex(/(PKTransitSecurityProgramTSAPreCheck|PKTransitSecurityProgramTSAPreCheckTouchlessID|PKTransitSecurityProgramOSS|PKTransitSecurityProgramITI|PKTransitSecurityProgramITD|PKTransitSecurityProgramGlobalEntry|PKTransitSecurityProgramCLEAR)/)),
  /**
   * @iOSVersion 26
   *
   * An array of IATA information SSRs that apply to the ticketed passenger. A comprehensive list of service SSRs can be found in the [IATA Airlines Developer Guide](https://guides.developer.iata.org/docs/21-1_ImplementationGuide.pdf) under A List of Information SSRs.
   */
  passengerInformationSSRs: Joi.array().items(Joi.string()),
  /**
   * @iOSVersion 26
   *
   * An array of IATA SSRs that apply to the ticketed passenger. A comprehensive list of service SSRs can be found in the [IATA Airlines Developer Guide](https://guides.developer.iata.org/docs/21-1_ImplementationGuide.pdf) under A List of Service SSRs.
   */
  passengerServiceSSRs: Joi.array().items(Joi.string()),
  performerNames: Joi.array().items(Joi.string()),
  /**
   * The priority status the ticketed passenger holds, such as `Gold` or `Silver`.
   * Use this key for any type of boarding pass.
   */
  priorityStatus: Joi.string(),
  playlistIDs: Joi.array().items(Joi.string()),
  seats: Joi.array().items(Seat),
  securityScreening: Joi.string(),
  silenceRequested: Joi.boolean(),
  sportName: Joi.string(),
  tailgatingAllowed: Joi.boolean(),
  /**
   * @iOSVersion 26
   *
   * A localizable string that denotes the ticket class, such as `Saver`, `Economy`, `First`. This value displays as a badge on the boarding pass.
   */
  ticketFareClass: Joi.string(),
  totalPrice: CurrencyAmount,
  /**
   * The name of the transit company. Use this key for any type of boarding pass.
   */
  transitProvider: Joi.string(),
  /**
   * A brief description of the current boarding status for the vessel, such as `On Time` or `Delayed`.
   * For delayed status, provide `currentBoardingDate`, `currentDepartureDate`, and `currentArrivalDate` where available.
   * Use this key for any type of boarding pass.
   */
  transitStatus: Joi.string(),
  /**
   * A brief description that explains the reason for the current transitStatus, such as `Thunderstorms`.
   * Use this key for any type of boarding pass.
   */
  transitStatusReason: Joi.string(),
  vehicleName: Joi.string(),
  vehicleNumber: Joi.string(),
  vehicleType: Joi.string(),
  venueEntrance: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  venueGatesOpenDate: Joi.string(),
  venueLocation: Location,
  venueName: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  venueParkingLotsOpenDate: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  venueBoxOfficeOpenDate: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  venueDoorsOpenDate: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  venueFanZoneOpenDate: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  venueOpenDate: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  venueCloseDate: Joi.string(),
  venuePhoneNumber: Joi.string(),
  venueRoom: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  venueRegionName: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  venueEntranceGate: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  venueEntranceDoor: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   */
  venueEntrancePortal: Joi.string(),
  wifiAccess: Joi.array().items(WifiNetwork)
});
const PassFieldContent = Joi.object().keys({
  attributedValue: Joi.alternatives(Joi.string().allow(""), Joi.number(), Joi.date().iso()),
  changeMessage: Joi.string(),
  dataDetectorTypes: Joi.array().items(Joi.string().regex(/(PKDataDetectorTypePhoneNumber|PKDataDetectorTypeLink|PKDataDetectorTypeAddress|PKDataDetectorTypeCalendarEvent)/, "dataDetectorType")),
  label: Joi.string().allow(""),
  textAlignment: Joi.string().regex(/(PKTextAlignmentLeft|PKTextAlignmentCenter|PKTextAlignmentRight|PKTextAlignmentNatural)/, "graphic-alignment"),
  key: Joi.string().required(),
  value: Joi.alternatives(Joi.string().allow(""), Joi.number(), Joi.date().iso()).required(),
  semantics: Semantics,
  // date fields formatters, all optionals
  dateStyle: Joi.string().regex(/(PKDateStyleNone|PKDateStyleShort|PKDateStyleMedium|PKDateStyleLong|PKDateStyleFull)/, "date style"),
  ignoresTimeZone: Joi.boolean(),
  isRelative: Joi.boolean(),
  timeStyle: Joi.string().regex(/(PKDateStyleNone|PKDateStyleShort|PKDateStyleMedium|PKDateStyleLong|PKDateStyleFull)/, "date style"),
  // number fields formatters, all optionals
  currencyCode: Joi.string().when("value", {
    is: Joi.number(),
    otherwise: Joi.string().forbidden()
  }),
  numberStyle: Joi.string().regex(/(PKNumberStyleDecimal|PKNumberStylePercent|PKNumberStyleScientific|PKNumberStyleSpellOut)/).when("value", {
    is: Joi.number(),
    otherwise: Joi.string().forbidden()
  })
});
const PassFieldContentWithRow = PassFieldContent.concat(Joi.object().keys({
  row: Joi.number().min(0).max(1)
}));
const NFC = Joi.object().keys({
  message: Joi.string().required().max(64),
  encryptionPublicKey: Joi.string().required(),
  requiresAuthentication: Joi.boolean()
});
const TransitType = Joi.string().regex(/(PKTransitTypeAir|PKTransitTypeBoat|PKTransitTypeBus|PKTransitTypeGeneric|PKTransitTypeTrain)/);
const PassFields = Joi.object().keys({
  auxiliaryFields: Joi.array().items(PassFieldContentWithRow),
  backFields: Joi.array().items(PassFieldContent),
  headerFields: Joi.array().items(PassFieldContent),
  primaryFields: Joi.array().items(PassFieldContent),
  secondaryFields: Joi.array().items(PassFieldContent),
  transitType: TransitType,
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain dashboard
   *
   * @see \<undiclosed>
   */
  additionalInfoFields: Joi.array().items(PassFieldContent)
});
const Personalize = Joi.object().keys({
  description: Joi.string().required(),
  requiredPersonalizationFields: Joi.array().items("PKPassPersonalizationFieldName", "PKPassPersonalizationFieldPostalCode", "PKPassPersonalizationFieldEmailAddress", "PKPassPersonalizationFieldPhoneNumber").required(),
  termsAndConditions: Joi.string()
});
const binary = Joi.binary ? Joi.binary() : Joi.custom((obj) => Buffer.isBuffer(obj));
const CertificatesSchema = Joi.object().keys({
  wwdr: Joi.alternatives(binary, Joi.string()).required(),
  signerCert: Joi.alternatives(binary, Joi.string()).required(),
  signerKey: Joi.alternatives(binary, Joi.string()).required(),
  signerKeyPassphrase: Joi.string()
}).required();
const ImageURLEntry = Joi.object({
  SHA256: Joi.string().required(),
  URL: Joi.string().regex(URL_REGEX).required(),
  scale: Joi.number().default(1),
  size: Joi.number().max(2 * 1024 * 1024)
  // 2 megabytes max
});
const Image = Joi.object({
  URLs: Joi.array().items(ImageURLEntry),
  reuseExisting: Joi.boolean()
});
const Images = Joi.object({
  headerImage: Image,
  venueMap: Image
});
const URLs = Joi.object({
  accessibilityURL: Joi.string().regex(URL_REGEX),
  addOnURL: Joi.string().regex(URL_REGEX),
  bagPolicyURL: Joi.string().regex(URL_REGEX),
  /**
   * Joi's email schema validates email TLDs and only allows TLDs that are registered in the IANA Registry.
   * This also requires NodeJS runtime to work (even though can be enabled client side, but discouraged)
   * Reference - https://github.com/hapijs/joi/issues/2390
   */
  contactVenueEmail: Joi.string().email({ tlds: false }),
  contactVenuePhoneNumber: Joi.string(),
  contactVenueWebsite: Joi.string().regex(URL_REGEX),
  directionsInformationURL: Joi.string().regex(URL_REGEX),
  merchandiseURL: Joi.string().regex(URL_REGEX),
  orderFoodURL: Joi.string().regex(URL_REGEX),
  parkingInformationURL: Joi.string().regex(URL_REGEX),
  purchaseParkingURL: Joi.string().regex(URL_REGEX),
  sellURL: Joi.string().regex(URL_REGEX),
  transferURL: Joi.string().regex(URL_REGEX),
  transitInformationURL: Joi.string().regex(URL_REGEX)
});
const DateInformation = Joi.object({
  date: Joi.alternatives(Joi.string().isoDate(), Joi.date().iso()).required(),
  ignoreTimeComponents: Joi.boolean(),
  isAllDay: Joi.boolean(),
  isUnannounced: Joi.boolean(),
  isUndetermined: Joi.boolean(),
  timeZone: Joi.string()
});
const UpcomingPassInformationEntry = Joi.object({
  URLs,
  additionalInfoFields: Joi.array().items(PassFieldContent),
  auxiliaryStoreIdentifiers: Joi.array().items(Joi.number()),
  backFields: Joi.array().items(PassFieldContent),
  dateInformation: DateInformation,
  identifier: Joi.string().required(),
  images: Images,
  isActive: Joi.boolean(),
  name: Joi.string().required(),
  semantics: Semantics.concat(Joi.object({
    venuePlaceID: Joi.string()
  })),
  type: Joi.string().valid("event").required()
});
const INIT = {
  INVALID_BUFFERS: "Cannot set buffers in constructor: expected object but received %s"
};
const CERTIFICATES = {
  INVALID: "Invalid certificate(s) loaded. %s. Please provide valid WWDR certificates and developer signer certificate and key (with passphrase).\nRefer to docs to obtain them"
};
const TRANSIT_TYPE = {
  UNEXPECTED_PASS_TYPE: "Cannot set transitType on a pass with type different from boardingPass.",
  INVALID: "Cannot set transitType because not compliant with Apple specifications. Refer to https://apple.co/3DHuAG4 for more - %s"
};
const PREFERRED_STYLE_SCHEMES = {
  UNEXPECTED_PASS_TYPE_SET: "Cannot set preferredStyleSchemes on a pass with type different from eventTicket or boardingPass.",
  UNEXPECTED_PASS_TYPE_GET: "Cannot get preferredStyleSchemes on a pass with type different from eventTicket or boardingPass.",
  INVALID: "Cannot set preferredStyleSchemes because not compliant with Apple specifications - %s"
};
const UPCOMING_PASS_INFORMATION = {
  UNEXPECTED_PASS_TYPE_SET: "Cannot set upcomingPassInformation on a pass with type different from eventTicket.",
  UNEXPECTED_PASS_TYPE_GET: "Cannot get upcomingPassInformation on a pass with type different from eventTicket.",
  UNEXPECTED_STYLE_SCHEME: "Cannot set upcomingPassInformation because 'preferredStyleSchemes' does not include 'posterEventTicket' style.",
  INVALID: "Cannot set upcomingPassInformation: validation failed. Be sure to follow the Apple specifications. - %s"
};
const PASS_TYPE = {
  INVALID: "Cannot set type because not compliant with Apple specifications. Refer to https://apple.co/3aFpSfg for a list of valid props - %s"
};
const TEMPLATE = {
  INVALID: "Cannot create pass from a template. %s"
};
const FILTER_VALID = {
  INVALID: "Cannot validate property. %s"
};
const FIELDS = {
  INVALID: "Cannot add field. %s",
  REPEATED_KEY: "Cannot add field with key '%s': another field already owns this key. Ignored."
};
const RELEVANT_DATE = {
  INVALID: "Cannot set relevant date. Date format is invalid"
};
const DATE = {
  INVALID: "Cannot set %s. Invalid date %s"
};
const LANGUAGES = {
  INVALID_LANG: "Cannot set localization. Expected a string for 'lang' but received %s",
  NO_TRANSLATIONS: "Cannot create or use language %s. If your itention was to just add a language (.lproj) folder to the bundle, both specify some translations or use .addBuffer to add some media."
};
const PASS_SOURCE = {
  INVALID: "Cannot add pass.json to bundle because it is invalid. %s",
  UNKNOWN_TYPE: "Cannot find a valid type in pass.json. You won't be able to set fields until you won't set explicitly one.",
  JOIN: "The imported pass.json's properties will be joined with the current setted props. You might lose some data."
};
const PERSONALIZE = {
  INVALID: "Cannot add personalization.json to bundle because it is invalid. %s"
};
const JSON$1 = {
  INVALID: "Cannot parse JSON. Invalid file"
};
const CLOSE = {
  MISSING_TYPE: "Cannot proceed creating the pass because type is missing.",
  MISSING_ICON: "At least one icon file is missing in your bundle. Your pass won't be openable by any Apple Device.",
  PERSONALIZATION_REMOVED: "Personalization file '%s' have been removed from the bundle as the requirements for personalization are not met.",
  MISSING_TRANSIT_TYPE: "Cannot proceed creating the pass because transitType is missing on your boardingPass."
};
const MODELS = {
  DIR_NOT_FOUND: "Cannot import model: directory %s not found.",
  FILE_NO_OPEN: "Cannot open model file. %s"
};
const BUNDLE = {
  MIME_TYPE_MISSING: "Cannot build Bundle. MimeType is missing",
  CLOSED: "Cannot add file or set property. Bundle is closed."
};
const FROM = {
  MISSING_SOURCE: "Cannot create PKPass from source: source is '%s'"
};
const PACK = {
  INVALID: "Cannot pack passes. Only PKPass instances allowed"
};
function format(messageName, ...values) {
  const replaceValues = values.reverse();
  return messageName.replace(/%s/g, () => replaceValues.pop());
}
const PreferredStyleSchemes = Joi.array().items(
  "posterEventTicket",
  "eventTicket",
  // or, since iOS 26
  "boardingPass",
  "semanticBoardingPass"
);
const RelevantDate = Joi.alternatives(Joi.object().keys({
  startDate: Joi.alternatives(Joi.string().isoDate(), Joi.date().iso()).required(),
  endDate: Joi.alternatives(Joi.string().isoDate(), Joi.date().iso()).required()
}), Joi.object().keys({
  /**
   * Since iOS 26
   */
  date: Joi.alternatives(Joi.string().isoDate(), Joi.date().iso()),
  /**
   * Since iOS 18, then was renamed in
   * 'date' in iOS 26 (what a breaking change)
   */
  relevantDate: Joi.alternatives(Joi.string().isoDate(), Joi.date().iso()).required()
}));
const PassPropsFromMethods = Joi.object({
  nfc: NFC,
  beacons: Joi.array().items(Beacon),
  barcodes: Joi.array().items(Barcode),
  relevantDate: Joi.string().isoDate(),
  relevantDates: Joi.array().items(RelevantDate),
  expirationDate: Joi.string().isoDate(),
  locations: Joi.array().items(Location$1),
  preferredStyleSchemes: PreferredStyleSchemes,
  upcomingPassInformation: Joi.array().items(UpcomingPassInformationEntry)
});
const PassKindsProps = Joi.object({
  coupon: PassFields.disallow("transitType"),
  generic: PassFields.disallow("transitType"),
  storeCard: PassFields.disallow("transitType"),
  eventTicket: PassFields.disallow("transitType"),
  boardingPass: PassFields
});
const PassType = Joi.string().regex(/(boardingPass|coupon|eventTicket|storeCard|generic)/);
const OverridablePassProps = Joi.object({
  formatVersion: Joi.number().default(1),
  semantics: Semantics,
  voided: Joi.boolean(),
  logoText: Joi.string(),
  description: Joi.string(),
  serialNumber: Joi.string(),
  appLaunchURL: Joi.string().uri(),
  teamIdentifier: Joi.string(),
  organizationName: Joi.string(),
  passTypeIdentifier: Joi.string(),
  sharingProhibited: Joi.boolean(),
  groupingIdentifier: Joi.string(),
  suppressStripShine: Joi.boolean(),
  maxDistance: Joi.number().positive(),
  authenticationToken: Joi.string().min(16),
  labelColor: Joi.string().regex(RGB_HEX_COLOR_REGEX),
  stripColor: Joi.string().regex(RGB_HEX_COLOR_REGEX),
  backgroundColor: Joi.string().regex(RGB_HEX_COLOR_REGEX),
  foregroundColor: Joi.string().regex(RGB_HEX_COLOR_REGEX),
  associatedStoreIdentifiers: Joi.array().items(Joi.number()),
  userInfo: Joi.alternatives(Joi.object().unknown(), Joi.array()),
  webServiceURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain Event Guide
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  bagPolicyURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle posterEventTicket, semanticBoardingPasses
   * @passDomain Event Guide, Semantic Boarding Passes
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  orderFoodURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain Event Guide
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  parkingInformationURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain Event Guide
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  directionsInformationURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain Event Guide
   *
   * @description
   *
   * URL to a resource to buy or access
   * the parking spot.
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  purchaseParkingURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain Event Guide
   *
   * @description
   *
   * URL to a resource to buy the
   * merchandise.
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  merchandiseURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain Event Guide
   *
   * @description
   *
   * URL to a resource about public or
   * private transportation to reach the
   * venue.
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  transitInformationURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain Event Guide
   *
   * @description
   *
   * URL to a resource about accessibility
   * in the events venue.
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  accessibilityURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain Event Guide
   *
   * @description
   *
   * An URL to link experiences to the
   * pass (upgrades and more).
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  addOnURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain Event Guide
   *
   * @description
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  contactVenueEmail: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain Event Guide
   *
   * @description
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  contactVenuePhoneNumber: Joi.string(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   * @passDomain Event Guide
   *
   * @description
   *
   * To show buttons in the event guide,
   * at least two among those marked with
   * "@passDomain Event Guide" must be used.
   */
  contactVenueWebsite: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   *
   * @description
   *
   * Will add a button among options near "share"
   */
  transferURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   *
   * @description
   *
   * Will add a button among options near "share"
   */
  sellURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   *
   * @description
   *
   * Will remove an automatic shadow in the new
   * event ticket layouts.
   */
  suppressHeaderDarkening: Joi.boolean(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   *
   * @description
   *
   * By default, the chin is colored with a
   * blur. Through this option, it is possible
   * to specify a different and specific color
   * for it.
   */
  footerBackgroundColor: Joi.string().regex(RGB_HEX_COLOR_REGEX),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   *
   * @description
   *
   * Enables the automatic calculation of the
   * `foregroundColor` and `labelColor` based
   * on the background image in the new event
   * ticket passes.
   *
   * If enabled, `foregroundColor` and `labelColor`
   * are ignored.
   */
  useAutomaticColors: Joi.boolean(),
  /**
   * @iOSVersion 18
   * @passStyle eventTicket (new layout)
   *
   * @description
   *
   * Applications AppStore Identifiers
   * related to the event ticket.
   *
   * It is not mandatory for the app to
   * be related to the pass issuer.
   *
   * Such applications won't be able to read
   * the passes users has (probably differently
   * by `associatedStoreIdentifiers`).
   */
  auxiliaryStoreIdentifiers: Joi.array().items(Joi.number()),
  /**
   * @iOSVersion 18.1
   *
   * The text to display next to the logo on posterEventTicket passes.
   */
  eventLogoText: Joi.string(),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * A URL for changing the seat for the ticket.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  changeSeatURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * A URL for in-flight entertainment.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  entertainmentURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * A URL for adding checked bags for the ticket.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  purchaseAdditionalBaggageURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * A URL that links to information to purchase lounge access.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  purchaseLoungeAccessURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * A URL for purchasing in-flight wifi.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  purchaseWifiURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * A URL for upgrading the flight.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  upgradeURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * A URL for management.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  managementURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * A URL for registering a service animal.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  registerServiceAnimalURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * A URL to report a lost bag.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  reportLostBagURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * A URL to request a wheel chair.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  requestWheelchairURL: Joi.string().regex(URL_REGEX),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * The email for the transit provider.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  transitProviderEmail: Joi.string(),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * The phone number for the transit provider.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  transitProviderPhoneNumber: Joi.string(),
  /**
   * @iOSVersion 26
   *
   * @description
   *
   * The URL for the transit provider.
   * Available only with Enhanced (or semantic) Boarding Passes
   */
  transitProviderWebsiteURL: Joi.string().regex(URL_REGEX)
}).with("webServiceURL", "authenticationToken");
const PassProps = Joi.object().concat(OverridablePassProps).concat(PassKindsProps).concat(PassPropsFromMethods);
const Template = Joi.object({
  model: Joi.string().required(),
  certificates: Joi.object().required()
});
function assertValidity(schema, data, customErrorMessage) {
  const validation = schema.validate(data);
  if (validation.error) {
    if (customErrorMessage) {
      console.warn(validation.error);
      throw new TypeError(`${validation.error.name} happened. ${format(customErrorMessage, validation.error.message)}`);
    }
    throw new TypeError(validation.error.message);
  }
}
function validate(schema, options) {
  const validationResult = schema.validate(options, {
    stripUnknown: true,
    abortEarly: true
  });
  if (validationResult.error) {
    throw validationResult.error;
  }
  return validationResult.value;
}
function filterValid(schema, source) {
  if (!source) {
    return [];
  }
  return source.reduce((acc, current) => {
    try {
      return [...acc, validate(schema, current)];
    } catch (err) {
      console.warn(format(FILTER_VALID.INVALID, err));
      return [...acc];
    }
  }, []);
}
function processDate(date) {
  if (!(date instanceof Date) || Number.isNaN(Number(date))) {
    throw "Invalid date";
  }
  return date.toISOString();
}
function removeHidden(from) {
  return from.filter((e) => e.charAt(0) !== ".");
}
function cloneRecursive(object) {
  const objectCopy = {};
  const objectEntries = Object.entries(object);
  for (let i = 0; i < objectEntries.length; i++) {
    const [key, value] = objectEntries[i];
    if (value && typeof value === "object") {
      if (Array.isArray(value)) {
        objectCopy[key] = value.slice();
        for (let j = 0; j < value.length; j++) {
          const item = value[j];
          objectCopy[key][j] = item && typeof item === "object" ? cloneRecursive(item) : item;
        }
      } else {
        objectCopy[key] = cloneRecursive(value);
      }
    } else {
      objectCopy[key] = value;
    }
  }
  return objectCopy;
}
function assertUnfrozen(instance) {
  if (instance.isFrozen) {
    throw new Error(BUNDLE.CLOSED);
  }
}
const passInstanceSymbol = /* @__PURE__ */ Symbol("passInstance");
const sharedKeysPoolSymbol = /* @__PURE__ */ Symbol("keysPool");
const fieldSchemaSymbol = /* @__PURE__ */ Symbol("fieldSchema");
class FieldsArray extends Array {
  constructor(passInstance, keysPool, fieldSchema, ...args) {
    super(...args);
    this[fieldSchemaSymbol] = fieldSchema;
    this[passInstanceSymbol] = passInstance;
    this[sharedKeysPoolSymbol] = keysPool;
  }
  push(...items) {
    const validItems = registerWithValidation(this, ...items);
    return super.push(...validItems);
  }
  pop() {
    return unregisterItems(this, () => super.pop());
  }
  splice(start, deleteCount, ...items) {
    const validItems = registerWithValidation(this, ...items);
    for (let i = start; i < start + deleteCount; i++) {
      this[sharedKeysPoolSymbol].delete(this[i].key);
    }
    return super.splice(start, deleteCount, ...validItems);
  }
  shift() {
    return unregisterItems(this, () => super.shift());
  }
  unshift(...items) {
    const validItems = registerWithValidation(this, ...items);
    return super.unshift(...validItems);
  }
}
function registerWithValidation(instance, ...items) {
  assertUnfrozen(instance[passInstanceSymbol]);
  let validItems = [];
  for (const field of items) {
    if (!field) {
      console.warn(format(FIELDS.INVALID, field));
      continue;
    }
    try {
      assertValidity(instance[fieldSchemaSymbol], field, FIELDS.INVALID);
      if (instance[sharedKeysPoolSymbol].has(field.key)) {
        throw new TypeError(format(FIELDS.REPEATED_KEY, field.key));
      }
      instance[sharedKeysPoolSymbol].add(field.key);
      validItems.push(field);
    } catch (err) {
      if (err instanceof Error) {
        console.warn(err.message ? err.message : err);
      } else {
        console.warn(err);
      }
    }
  }
  return validItems;
}
function unregisterItems(instance, removeFn) {
  assertUnfrozen(instance[passInstanceSymbol]);
  const element = removeFn();
  instance[sharedKeysPoolSymbol].delete(element.key);
  return element;
}
var _a$1;
const filesSymbol = /* @__PURE__ */ Symbol("bundleFiles");
const freezeSymbol = /* @__PURE__ */ Symbol("bundleFreeze");
const mimeTypeSymbol = /* @__PURE__ */ Symbol("bundleMimeType");
class Bundle {
  constructor(mimeType) {
    this[_a$1] = {};
    if (!mimeType) {
      throw new Error(BUNDLE.MIME_TYPE_MISSING);
    }
    this[mimeTypeSymbol] = mimeType;
  }
  /**
   * Creates a bundle and exposes the
   * function to freeze it manually once
   * completed.
   *
   * This was made to not expose freeze
   * function outside of Bundle class.
   *
   * Normally, a bundle would get freezed
   * when using getAsBuffer or getAsStream
   * but when creating a PKPasses archive,
   * we need to freeze the bundle so the
   * user cannot add more files (we want to
   * allow them to only the selected files)
   * but also letting them choose how to
   * export it.
   *
   * @param mimeType
   * @returns
   */
  static freezable(mimeType) {
    const bundle = new Bundle(mimeType);
    return [bundle, () => bundle[freezeSymbol]()];
  }
  /**
   * Retrieves bundle's mimeType
   */
  get mimeType() {
    return this[mimeTypeSymbol];
  }
  /**
   * Freezes the bundle so no more files
   * can be added any further.
   */
  [(_a$1 = filesSymbol, freezeSymbol)]() {
    if (this.isFrozen) {
      return;
    }
    Object.freeze(this[filesSymbol]);
  }
  /**
   * Tells if this bundle still allows files to be added.
   * @returns false if files are allowed, true otherwise
   */
  get isFrozen() {
    return Object.isFrozen(this[filesSymbol]);
  }
  /**
   * Returns a copy of the current list of buffers
   * that have been added to the class.
   *
   * It does not include translation files, manifest
   * and signature.
   *
   * Final files list might differ due to export
   * conditions.
   */
  get files() {
    return Object.keys(this[filesSymbol]);
  }
  /**
   * Allows files to be added to the bundle.
   * If the bundle is closed, it will throw an error.
   *
   * @param fileName
   * @param buffer
   */
  addBuffer(fileName, buffer) {
    if (this.isFrozen) {
      throw new Error(BUNDLE.CLOSED);
    }
    this[filesSymbol][fileName] = buffer;
  }
  /**
   * Closes the bundle and returns it as a Buffer.
   * Once closed, the bundle does not allow files
   * to be added any further.
   *
   * @returns Buffer
   */
  getAsBuffer() {
    this[freezeSymbol]();
    return Buffer.from(toArray(createZipFilesMap(this[filesSymbol])));
  }
  /**
   * Closes the bundle and returns it as a stream.
   * Once closed, the bundle does not allow files
   * to be added any further.
   *
   * @returns
   */
  getAsStream() {
    this[freezeSymbol]();
    return Readable.from(Buffer.from(toArray(createZipFilesMap(this[filesSymbol]))));
  }
  /**
   * Closes the bundle and returns it as an object.
   * This allows developers to choose a different way
   * of serving, analyzing or zipping the file, outside the
   * default compression system.
   *
   * @returns a frozen object containing files paths as key
   * 		and Buffers as content.
   */
  getAsRaw() {
    this[freezeSymbol]();
    return Object.freeze({ ...this[filesSymbol] });
  }
}
function createZipFilesMap(files) {
  return Object.entries(files).map(([path2, data]) => ({
    path: path2,
    data
  }));
}
async function getModelFolderContents(model) {
  try {
    const modelPath = `${model}${!path.extname(model) && ".pass" || ""}`;
    const modelFilesList = await promises.readdir(modelPath);
    const modelSuitableRootPaths = removeHidden(modelFilesList).filter((f) => !/(manifest|signature)/i.test(f) && /.+$/.test(path.parse(f).ext));
    const modelRecords = await Promise.all(modelSuitableRootPaths.map((fileOrDirectoryPath) => readFileOrDirectory(path.resolve(modelPath, fileOrDirectoryPath))));
    return Object.fromEntries(modelRecords.flat(1));
  } catch (err) {
    if (!isErrorErrNoException(err) || !isMissingFileError(err)) {
      throw err;
    }
    if (isFileReadingFailure(err)) {
      throw new Error(format(MODELS.FILE_NO_OPEN, JSON.stringify(err)));
    }
    if (isDirectoryReadingFailure(err)) {
      throw new Error(format(MODELS.DIR_NOT_FOUND, err.path));
    }
    throw err;
  }
}
function isErrorErrNoException(err) {
  return Object.prototype.hasOwnProperty.call(err, "errno");
}
function isMissingFileError(err) {
  return err.code === "ENOENT";
}
function isDirectoryReadingFailure(err) {
  return err.syscall === "scandir";
}
function isFileReadingFailure(err) {
  return err.syscall === "open";
}
async function readFileOrDirectory(filePath) {
  const stats = await promises.lstat(filePath);
  if (stats.isDirectory()) {
    return readFilesInDirectory(filePath);
  } else {
    return getFileContents(filePath).then((result) => [result]);
  }
}
async function readFilesInDirectory(filePath) {
  const dirContent = await promises.readdir(filePath).then(removeHidden);
  return Promise.all(dirContent.map((fileName) => getFileContents(path.resolve(filePath, fileName), 2)));
}
async function getFileContents(filePath, pathSlicesDepthFromEnd = 1) {
  const fileComponents = filePath.split(path.sep);
  const fileName = fileComponents.slice(fileComponents.length - pathSlicesDepthFromEnd).join("/");
  const content = await promises.readFile(filePath);
  return [fileName, content];
}
function createHash(buffer) {
  const hashFlow = forge.md.sha1.create();
  hashFlow.update(buffer.toString("binary"));
  return hashFlow.digest().toHex();
}
function create$1(manifestBuffer, certificates) {
  const signature = forge.pkcs7.createSignedData();
  signature.content = new forge.util.ByteStringBuffer(manifestBuffer);
  const { wwdr, signerCert, signerKey } = parseCertificates(getStringCertificates(certificates));
  signature.addCertificate(wwdr);
  signature.addCertificate(signerCert);
  signature.addSigner({
    key: signerKey,
    certificate: signerCert,
    digestAlgorithm: forge.pki.oids.sha1,
    authenticatedAttributes: [
      {
        type: forge.pki.oids.contentType,
        value: forge.pki.oids.data
      },
      {
        type: forge.pki.oids.messageDigest
      },
      {
        type: forge.pki.oids.signingTime
      }
    ]
  });
  signature.sign({ detached: true });
  return Buffer.from(forge.asn1.toDer(signature.toAsn1()).getBytes(), "binary");
}
function parseCertificates(certificates) {
  const { signerCert, signerKey, wwdr, signerKeyPassphrase } = certificates;
  return {
    signerCert: forge.pki.certificateFromPem(signerCert.toString("utf-8")),
    wwdr: forge.pki.certificateFromPem(wwdr.toString("utf-8")),
    signerKey: forge.pki.decryptRsaPrivateKey(signerKey.toString("utf-8"), signerKeyPassphrase)
  };
}
function getStringCertificates(certificates) {
  return {
    signerKeyPassphrase: certificates.signerKeyPassphrase,
    wwdr: Buffer.from(certificates.wwdr).toString("utf-8"),
    signerCert: Buffer.from(certificates.signerCert).toString("utf-8"),
    signerKey: Buffer.from(certificates.signerKey).toString("utf-8")
  };
}
function parse(buffer) {
  const fileAsString = buffer.toString("utf8");
  const translationRowRegex = /"(?<key>.+)"\s+=\s+"(?<value>.+)";\n?/;
  const commentRowRegex = /\/\*\s*(.+)\s*\*\//;
  let translations = [];
  let comments = [];
  let blockStartPoint = 0;
  let blockEndPoint = 0;
  do {
    if (
      /** New Line, new life */
      /\n/.test(fileAsString[blockEndPoint]) || /** EOF  */
      blockEndPoint === fileAsString.length
    ) {
      let match;
      const section = fileAsString.substring(blockStartPoint, blockEndPoint + 1);
      if ((match = section.match(translationRowRegex)) && match.groups) {
        const { groups: { key, value } } = match;
        translations.push([key, value]);
      } else if (match = section.match(commentRowRegex)) {
        const [, content] = match;
        comments.push(content.trimEnd());
      }
      blockEndPoint += 2;
      blockStartPoint = blockEndPoint - 1;
    } else {
      blockEndPoint += 1;
    }
  } while (blockEndPoint <= fileAsString.length);
  return {
    translations,
    comments
  };
}
function create(translations) {
  const stringContents = [];
  const translationsEntries = Object.entries(translations);
  for (let i = 0; i < translationsEntries.length; i++) {
    const [key, value] = translationsEntries[i];
    stringContents.push(`"${key}" = "${value}";`);
  }
  return Buffer.from(stringContents.join(EOL));
}
var _a, _b, _c;
const propsSymbol = /* @__PURE__ */ Symbol("props");
const localizationSymbol = /* @__PURE__ */ Symbol("pass.l10n");
const importMetadataSymbol = /* @__PURE__ */ Symbol("import.pass.metadata");
const createManifestSymbol = /* @__PURE__ */ Symbol("pass.manifest");
const closePassSymbol = /* @__PURE__ */ Symbol("pass.close");
const passTypeSymbol = /* @__PURE__ */ Symbol("pass.type");
const certificatesSymbol = /* @__PURE__ */ Symbol("pass.certificates");
const RegExps = {
  PASS_JSON: /pass\.json/,
  MANIFEST_OR_SIGNATURE: /manifest|signature/,
  PERSONALIZATION: {
    JSON: /personalization\.json/,
    LOGO: /personalizationLogo@(?:.{2})/
  },
  PASS_STRINGS: /(?<lang>[a-zA-Z-]{2,}).lproj\/pass\.strings/,
  PASS_ICON: /icon(?:@\d{1}x)?/
};
class PKPass extends Bundle {
  /**
   * Either create a pass from another one
   * or a disk path.
   *
   * @param source
   * @returns
   */
  static async from(source, props) {
    let certificates = void 0;
    let buffers = void 0;
    if (!source) {
      throw new TypeError(format(FROM.MISSING_SOURCE, source));
    }
    if (source instanceof PKPass) {
      certificates = source[certificatesSymbol];
      buffers = {};
      const buffersEntries = Object.entries(source[filesSymbol]);
      for (let i = 0; i < buffersEntries.length; i++) {
        const [fileName, contentBuffer] = buffersEntries[i];
        buffers[fileName] = Buffer.alloc(contentBuffer.length);
        contentBuffer.copy(buffers[fileName]);
      }
      buffers["pass.json"] = Buffer.from(JSON.stringify(source[propsSymbol]));
    } else {
      assertValidity(Template, source, TEMPLATE.INVALID);
      buffers = await getModelFolderContents(source.model);
      certificates = source.certificates;
    }
    return new PKPass(buffers, certificates, props);
  }
  /**
   * Creates a Bundle made of PKPass to be distributed
   * as a `.pkpasses` zip file. Returns a Bundle instance
   * so it can be outputted both as stream or as a buffer.
   *
   * Using this will freeze all the instances passed as
   * parameter.
   *
   * Throws if not all the files are instance of PKPass.
   *
   * @param passes
   */
  static pack(...passes) {
    const [bundle, freezeBundle] = Bundle.freezable("application/vnd.apple.pkpasses");
    for (let i = 0; i < passes.length; i++) {
      const pass = passes[i];
      if (!(pass instanceof PKPass)) {
        throw new Error(PACK.INVALID);
      }
      bundle.addBuffer(`packed-pass-${i + 1}.pkpass`, pass.getAsBuffer());
    }
    freezeBundle();
    return bundle;
  }
  // **************** //
  // *** INSTANCE *** //
  // **************** //
  constructor(buffers, certificates, props) {
    super("application/vnd.apple.pkpass");
    this[_a] = {};
    this[_b] = {};
    this[_c] = void 0;
    if (buffers && typeof buffers === "object") {
      const buffersEntries = Object.entries(buffers);
      for (let i = buffersEntries.length, buffer; buffer = buffersEntries[--i]; ) {
        const [fileName, contentBuffer] = buffer;
        this.addBuffer(fileName, contentBuffer);
      }
    } else {
      console.warn(format(INIT.INVALID_BUFFERS, typeof buffers));
    }
    if (props) {
      const overridesValidation = validate(OverridablePassProps, props);
      Object.assign(this[propsSymbol], overridesValidation);
    }
    if (certificates) {
      this.certificates = certificates;
    }
  }
  /**
   * Allows changing the certificates, if needed.
   * They are actually expected to be received in
   * the constructor, but they can get overridden
   * here for whatever purpose.
   *
   * When using this setter, all certificates are
   * expected to be received, or an exception will
   * be thrown.
   *
   * @param certs
   */
  set certificates(certs) {
    assertUnfrozen(this);
    assertValidity(CertificatesSchema, certs, CERTIFICATES.INVALID);
    this[certificatesSymbol] = certs;
  }
  /**
   * Allows retrieving current languages
   */
  get languages() {
    return Object.keys(this[localizationSymbol]);
  }
  /**
   * Allows getting an image of the props
   * that are composing your pass instance.
   */
  get props() {
    return cloneRecursive(this[propsSymbol]);
  }
  /**
   * Allows accessing to iOS 18 new property
   * `preferredStyleSchemes`.
   *
   * @throws if current type is not "eventTicket" and is not "boardingPass".
   */
  get preferredStyleSchemes() {
    if (this.type !== "eventTicket" && this.type !== "boardingPass") {
      throw new TypeError(PREFERRED_STYLE_SCHEMES.UNEXPECTED_PASS_TYPE_GET);
    }
    return this[propsSymbol].preferredStyleSchemes;
  }
  /**
   * Allows setting a preferredStyleSchemes property
   * for a eventTicket. Use this to select
   * either the Poster Event Tickets (iOS 18+) or the Semantic
   * Boarding passes (iOS 26+).
   *
   * @throws if current type is not "eventTicket".
   * @param value
   */
  set preferredStyleSchemes(value) {
    assertUnfrozen(this);
    if (this.type !== "eventTicket" && this.type !== "boardingPass") {
      throw new TypeError(PREFERRED_STYLE_SCHEMES.UNEXPECTED_PASS_TYPE_SET);
    }
    assertValidity(PreferredStyleSchemes, value, PREFERRED_STYLE_SCHEMES.INVALID);
    this[propsSymbol].preferredStyleSchemes = value;
  }
  /**
   * Allows setting UpcomingPassInformation for poster event tickets
   * (iOS 26+).
   *
   * @throws if current type is not "eventTicket"
   * @throws if preferredStyleSchemes is not set or does not include "posterEventTicket"
   */
  set upcomingPassInformation(value) {
    var _d;
    assertUnfrozen(this);
    if (this.type !== "eventTicket") {
      throw new TypeError(UPCOMING_PASS_INFORMATION.UNEXPECTED_PASS_TYPE_SET);
    }
    if (!((_d = this.preferredStyleSchemes) === null || _d === void 0 ? void 0 : _d.includes("posterEventTicket"))) {
      throw new TypeError(UPCOMING_PASS_INFORMATION.UNEXPECTED_STYLE_SCHEME);
    }
    for (const entry of value) {
      assertValidity(UpcomingPassInformationEntry, entry, UPCOMING_PASS_INFORMATION.INVALID);
    }
    this[propsSymbol].upcomingPassInformation = value;
  }
  get upcomingPassInformation() {
    if (this.type !== "eventTicket") {
      throw new TypeError(UPCOMING_PASS_INFORMATION.UNEXPECTED_PASS_TYPE_GET);
    }
    return this[propsSymbol].upcomingPassInformation || [];
  }
  /**
   * Allows setting a transitType property
   * for a boardingPass.
   *
   * @throws if current type is not "boardingPass".
   * @param value
   */
  set transitType(value) {
    assertUnfrozen(this);
    if (this.type !== "boardingPass") {
      throw new TypeError(TRANSIT_TYPE.UNEXPECTED_PASS_TYPE);
    }
    assertValidity(TransitType, value, TRANSIT_TYPE.INVALID);
    this[propsSymbol]["boardingPass"].transitType = value;
  }
  /**
   * Allows getting the current transitType
   * from pass props.
   *
   * @throws (automatically) if current type is not "boardingPass".
   */
  get transitType() {
    return this[propsSymbol]["boardingPass"].transitType;
  }
  /**
   * Allows accessing to primaryFields object.
   *
   * @throws (automatically) if no valid pass.json
   * 		has been parsed yet or, anyway, if current
   * 		instance has not a valid type set yet.
   */
  get primaryFields() {
    return this[propsSymbol][this.type].primaryFields;
  }
  /**
   * Allows accessing to secondaryFields object
   *
   * @throws (automatically) if no valid pass.json
   * 		has been parsed yet or, anyway, if current
   * 		instance has not a valid type set yet.
   */
  get secondaryFields() {
    return this[propsSymbol][this.type].secondaryFields;
  }
  /**
   * Allows accessing to auxiliaryFields object
   *
   * For Typescript users: this signature allows
   * in any case to add the 'row' field, but on
   * runtime they are only allowed on "eventTicket"
   * passes.
   *
   * @throws (automatically) if no valid pass.json
   * 		has been parsed yet or, anyway, if current
   * 		instance has not a valid type set yet.
   */
  get auxiliaryFields() {
    return this[propsSymbol][this.type].auxiliaryFields;
  }
  /**
   * Allows accessing to headerFields object
   *
   * @throws (automatically) if no valid pass.json
   * 		has been parsed yet or, anyway, if current
   * 		instance has not a valid type set yet.
   */
  get headerFields() {
    return this[propsSymbol][this.type].headerFields;
  }
  /**
   * Allows accessing to backFields object
   *
   * @throws (automatically) if no valid pass.json
   * 		has been parsed yet or, anyway, if current
   * 		instance has not a valid type set yet.
   */
  get backFields() {
    return this[propsSymbol][this.type].backFields;
  }
  /**
   * Allows accessing to new iOS 18
   * event ticket additional fields
   *
   * @throws (automatically) if no valid pass.json
   * 		has been parsed yet or, anyway, if current
   *		type is not "eventTicket".
   */
  get additionalInfoFields() {
    return this[propsSymbol]["eventTicket"].additionalInfoFields;
  }
  /**
   * Allows setting a pass type.
   *
   * **Warning**: setting a type with this setter,
   * will reset all the fields (primaryFields,
   * secondaryFields, headerFields, auxiliaryFields, backFields),
   * both imported or manually set.
   */
  set type(nextType) {
    assertUnfrozen(this);
    assertValidity(PassType, nextType, PASS_TYPE.INVALID);
    const type = nextType;
    if (this.type) {
      this[propsSymbol][this.type] = void 0;
      this[propsSymbol].preferredStyleSchemes = void 0;
    }
    const sharedKeysPool = /* @__PURE__ */ new Set();
    this[passTypeSymbol] = type;
    this[propsSymbol][type] = {
      headerFields: new FieldsArray(this, sharedKeysPool, PassFieldContent),
      primaryFields: new FieldsArray(this, sharedKeysPool, PassFieldContent),
      secondaryFields: new FieldsArray(this, sharedKeysPool, PassFieldContent),
      auxiliaryFields: new FieldsArray(this, sharedKeysPool, type === "eventTicket" ? PassFieldContentWithRow : PassFieldContent),
      backFields: new FieldsArray(this, sharedKeysPool, PassFieldContent),
      additionalInfoFields: new FieldsArray(this, sharedKeysPool, PassFieldContent),
      transitType: void 0
    };
  }
  get type() {
    var _d;
    return (_d = this[passTypeSymbol]) !== null && _d !== void 0 ? _d : void 0;
  }
  // **************************** //
  // *** ASSETS SETUP METHODS *** //
  // **************************** //
  /**
   * Allows adding a new asset inside the pass / bundle with
   * the following exceptions:
   *
   * - Empty buffers are ignored;
   * - `manifest.json` and `signature` files will be ignored;
   * - `pass.json` will be read validated and merged in the
   * 	current instance, if it wasn't added previously.
   * 	It's properties will overwrite the instance ones.
   * 	You might loose data;
   * - `pass.strings` files will be read, parsed and merged
   * 	with the current translations. Comments will be ignored;
   * - `personalization.json` will be read, validated and added.
   * 	They will be stripped out when exporting the pass if
   * 	it won't have NFC details or if any of the personalization
   * 	files is missing;
   *
   * @param pathName
   * @param buffer
   */
  addBuffer(pathName, buffer) {
    if (!(buffer === null || buffer === void 0 ? void 0 : buffer.length)) {
      return;
    }
    if (RegExps.MANIFEST_OR_SIGNATURE.test(pathName)) {
      return;
    }
    if (RegExps.PASS_JSON.test(pathName)) {
      if (this[filesSymbol]["pass.json"]) {
        return;
      }
      try {
        this[importMetadataSymbol](validateJSONBuffer(buffer, PassProps));
      } catch (err) {
        console.warn(format(PASS_SOURCE.INVALID, err));
        return;
      }
      return super.addBuffer(pathName, Buffer.alloc(0));
    }
    if (RegExps.PERSONALIZATION.JSON.test(pathName)) {
      try {
        validateJSONBuffer(buffer, Personalize);
      } catch (err) {
        console.warn(format(PERSONALIZE.INVALID, err));
        return;
      }
      return super.addBuffer(pathName, buffer);
    }
    const normalizedPathName = pathName.replace(path__default.sep, "/");
    let match;
    if (match = normalizedPathName.match(RegExps.PASS_STRINGS)) {
      const [, lang] = match;
      const parsedTranslations = parse(buffer).translations;
      if (!parsedTranslations.length) {
        return;
      }
      this.localize(lang, Object.fromEntries(parsedTranslations));
      return;
    }
    return super.addBuffer(normalizedPathName, buffer);
  }
  /**
   * Given data from a pass.json, reads them to bring them
   * into the current pass instance.
   *
   * @param data
   */
  [(_a = propsSymbol, _b = localizationSymbol, _c = passTypeSymbol, importMetadataSymbol)](data) {
    const possibleTypes = [
      "boardingPass",
      "coupon",
      "eventTicket",
      "storeCard",
      "generic"
    ];
    const type = possibleTypes.find((type2) => Boolean(data[type2]));
    const { boardingPass, coupon, storeCard, generic, eventTicket, ...otherPassData } = data;
    if (Object.keys(this[propsSymbol]).length) {
      console.warn(PASS_SOURCE.JOIN);
    }
    Object.assign(this[propsSymbol], otherPassData);
    if (!type) {
      if (!this[passTypeSymbol]) {
        console.warn(PASS_SOURCE.UNKNOWN_TYPE);
      }
    } else {
      this.type = type;
      const { headerFields = [], primaryFields = [], secondaryFields = [], auxiliaryFields = [], backFields = [], transitType, additionalInfoFields = [] } = data[type] || {};
      this.headerFields.push(...headerFields);
      this.primaryFields.push(...primaryFields);
      this.secondaryFields.push(...secondaryFields);
      this.auxiliaryFields.push(...auxiliaryFields);
      this.backFields.push(...backFields);
      if (this.type === "boardingPass") {
        this.transitType = transitType;
      }
      if (this.type === "eventTicket") {
        this.additionalInfoFields.push(...additionalInfoFields);
      }
    }
  }
  /**
   * Creates the manifest starting from files
   * added to the bundle
   */
  [createManifestSymbol]() {
    const manifest = Object.entries(this[filesSymbol]).reduce((acc, [fileName, buffer]) => ({
      ...acc,
      [fileName]: createHash(buffer)
    }), {});
    return Buffer.from(JSON.stringify(manifest));
  }
  /**
   * Applies the last validation checks against props,
   * applies the props to pass.json and creates l10n
   * files and folders and creates manifest and
   * signature files
   */
  [closePassSymbol]() {
    if (!this.type) {
      throw new TypeError(CLOSE.MISSING_TYPE);
    }
    const fileNames = Object.keys(this[filesSymbol]);
    const passJson = Buffer.from(JSON.stringify(this[propsSymbol]));
    super.addBuffer("pass.json", passJson);
    if (!fileNames.some((fileName) => RegExps.PASS_ICON.test(fileName))) {
      console.warn(CLOSE.MISSING_ICON);
    }
    const localizationEntries = Object.entries(this[localizationSymbol]);
    for (let i = localizationEntries.length - 1; i >= 0; i--) {
      const [lang, translations] = localizationEntries[i];
      const stringsFile = create(translations);
      if (stringsFile.length) {
        super.addBuffer(`${lang}.lproj/pass.strings`, stringsFile);
      }
    }
    const meetsPersonalizationRequirements = Boolean(this[propsSymbol]["nfc"] && this[filesSymbol]["personalization.json"] && fileNames.find((file) => RegExps.PERSONALIZATION.LOGO.test(file)));
    if (!meetsPersonalizationRequirements) {
      for (let i = 0; i < fileNames.length; i++) {
        if (fileNames[i].includes("personalization")) {
          console.warn(format(CLOSE.PERSONALIZATION_REMOVED, fileNames[i]));
          delete this[filesSymbol][fileNames[i]];
        }
      }
    }
    if (this.type === "boardingPass" && !this.transitType) {
      throw new TypeError(CLOSE.MISSING_TRANSIT_TYPE);
    }
    const manifestBuffer = this[createManifestSymbol]();
    super.addBuffer("manifest.json", manifestBuffer);
    const signatureBuffer = create$1(manifestBuffer, this[certificatesSymbol]);
    super.addBuffer("signature", signatureBuffer);
  }
  // ************************* //
  // *** EXPORTING METHODS *** //
  // ************************* //
  /**
   * Exports the pass as a zip buffer. When this method
   * is invoked, the bundle will get frozen and, thus,
   * no files will be allowed to be added any further.
   *
   * @returns
   */
  getAsBuffer() {
    if (!this.isFrozen) {
      this[closePassSymbol]();
    }
    return super.getAsBuffer();
  }
  /**
   * Exports the pass as a zip stream. When this method
   * is invoked, the bundle will get frozen and, thus,
   * no files will be allowed to be added any further.
   *
   * @returns
   */
  getAsStream() {
    if (!this.isFrozen) {
      this[closePassSymbol]();
    }
    return super.getAsStream();
  }
  /**
   * Exports the pass as a list of file paths and buffers.
   * When this method is invoked, the bundle will get
   * frozen and, thus, no files will be allowed to be
   * added any further.
   *
   * This allows developers to choose a different way
   * of serving, analyzing or zipping the file, outside the
   * default compression system.
   *
   * @returns a frozen object containing files paths as key
   * 		and Buffers as content.
   */
  getAsRaw() {
    if (!this.isFrozen) {
      this[closePassSymbol]();
    }
    return super.getAsRaw();
  }
  // ************************** //
  // *** DATA SETUP METHODS *** //
  // ************************** //
  /**
   * Allows to add a localization details to the
   * final bundle with some translations.
   *
   * If the language already exists, translations will be
   * merged with the existing ones.
   *
   * Setting `translations` to `null` fully deletes a language,
   * its translations and its files.
   *
   * @see https://developer.apple.com/documentation/walletpasses/creating_the_source_for_a_pass#3736718
   * @param lang
   * @param translations
   */
  localize(lang, translations) {
    var _d;
    var _e;
    assertUnfrozen(this);
    if (typeof lang !== "string") {
      throw new TypeError(format(LANGUAGES.INVALID_LANG, typeof lang));
    }
    if (translations === null) {
      delete this[localizationSymbol][lang];
      const allFilesKeys = Object.keys(this[filesSymbol]);
      const langFolderIdentifier = `${lang}.lproj`;
      for (let i = allFilesKeys.length - 1; i >= 0; i--) {
        const filePath = allFilesKeys[i];
        if (filePath.startsWith(langFolderIdentifier)) {
          delete this[filesSymbol][filePath];
        }
      }
      return;
    }
    if (!translations || !Object.keys(translations).length) {
      console.warn(format(LANGUAGES.NO_TRANSLATIONS, lang));
      return;
    }
    (_d = (_e = this[localizationSymbol])[lang]) !== null && _d !== void 0 ? _d : _e[lang] = {};
    if (typeof translations === "object" && !Array.isArray(translations)) {
      Object.assign(this[localizationSymbol][lang], translations);
    }
  }
  /**
   * Allows to specify an expiration date for the pass.
   *
   * Pass `null` to remove the expiration date.
   *
   * @param date
   * @throws if pass is frozen due to previous export
   * @returns
   */
  setExpirationDate(date) {
    assertUnfrozen(this);
    if (date === null) {
      delete this[propsSymbol]["expirationDate"];
      return;
    }
    try {
      this[propsSymbol]["expirationDate"] = processDate(date);
    } catch (err) {
      throw new TypeError(format(DATE.INVALID, "expirationDate", date));
    }
  }
  setBeacons(...beacons) {
    assertUnfrozen(this);
    if (beacons[0] === null) {
      delete this[propsSymbol]["beacons"];
      return;
    }
    this[propsSymbol]["beacons"] = filterValid(Beacon, beacons);
  }
  setLocations(...locations) {
    assertUnfrozen(this);
    if (locations[0] === null) {
      delete this[propsSymbol]["locations"];
      return;
    }
    this[propsSymbol]["locations"] = filterValid(Location$1, locations);
  }
  /**
   * Allows setting a series of relevancy intervals or
   * relevancy entries for the pass.
   *
   * Please note that `RelevantDate[]` `relevantDate` property was renamed
   * in "date" since iOS 26. Since retro-compatibility is not ensured,
   * this methods takes `date`, and fallbacks to `relevantDate`, and use
   * the first value found for both properties.
   *
   * @param {Schemas.RelevantDate[] | null} relevancyEntries
   * @returns {void}
   */
  setRelevantDates(relevancyEntries) {
    assertUnfrozen(this);
    if (relevancyEntries === null) {
      this[propsSymbol]["relevantDates"] = void 0;
      return;
    }
    const processedDateEntries = relevancyEntries.reduce((acc, entry) => {
      try {
        validate(RelevantDate, entry);
        if (isRelevantEntry(entry)) {
          const date = processDate(new Date(entry.date || entry.relevantDate));
          acc.push({
            relevantDate: date,
            date
          });
          return acc;
        }
        acc.push({
          startDate: processDate(new Date(entry.startDate)),
          endDate: processDate(new Date(entry.endDate))
        });
      } catch (err) {
        console.warn(new TypeError(RELEVANT_DATE.INVALID));
      }
      return acc;
    }, []);
    this[propsSymbol]["relevantDates"] = processedDateEntries;
  }
  /**
   * Allows setting a relevant date in which the OS
   * should show this pass.
   *
   * Pass `null` to remove relevant date from this pass.
   *
   * @param {Date | null} date
   * @throws if pass is frozen due to previous export
   *
   * @warning `relevantDate` property has been deprecated in iOS 18
   * in order to get replaced by `relevantDates` array of intervals
   * (`relevantDates[].startDate` + `relevantDates[].endDate`)
   * or single date (`relevantDates[].relevantDate`).
   */
  setRelevantDate(date) {
    assertUnfrozen(this);
    if (date === null) {
      delete this[propsSymbol]["relevantDate"];
      return;
    }
    try {
      this[propsSymbol]["relevantDate"] = processDate(date);
    } catch (err) {
      throw new TypeError(format(DATE.INVALID, "relevantDate", date));
    }
  }
  setBarcodes(...barcodes) {
    assertUnfrozen(this);
    if (!barcodes.length) {
      return;
    }
    if (barcodes[0] === null) {
      delete this[propsSymbol]["barcodes"];
      return;
    }
    let finalBarcodes;
    if (typeof barcodes[0] === "string") {
      const supportedFormats = [
        "PKBarcodeFormatQR",
        "PKBarcodeFormatPDF417",
        "PKBarcodeFormatAztec",
        "PKBarcodeFormatCode128"
      ];
      finalBarcodes = supportedFormats.map((format2) => validate(Barcode, {
        format: format2,
        message: barcodes[0]
      }));
    } else {
      finalBarcodes = filterValid(Barcode, barcodes);
    }
    this[propsSymbol]["barcodes"] = finalBarcodes;
  }
  /**
   * Allows to specify details to make this, an
   * NFC-capable pass.
   *
   * Pass `null` as parameter to remove it at all.
   *
   * @see https://developer.apple.com/documentation/walletpasses/pass/nfc
   * @param data
   * @throws if pass is frozen due to previous export
   * @returns
   */
  setNFC(nfc) {
    var _d;
    assertUnfrozen(this);
    if (nfc === null) {
      delete this[propsSymbol]["nfc"];
      return;
    }
    this[propsSymbol]["nfc"] = (_d = validate(NFC, nfc)) !== null && _d !== void 0 ? _d : void 0;
  }
}
function validateJSONBuffer(buffer, schema) {
  let contentAsJSON;
  try {
    contentAsJSON = JSON.parse(buffer.toString("utf8"));
  } catch (err) {
    throw new TypeError(JSON$1.INVALID);
  }
  return validate(schema, contentAsJSON);
}
function isRelevantEntry(entry) {
  const isRelevantDateAvailable = Object.prototype.hasOwnProperty.call(entry, "relevantDate") && "relevantDate" in entry;
  const isDateAvailable = Object.prototype.hasOwnProperty.call(entry, "date") && "date" in entry;
  return isRelevantDateAvailable || isDateAvailable;
}
export {
  PKPass as P
};
