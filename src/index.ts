// Generated from the API contract by sdks/generators/node.ts. Do not edit:
// change the contract and run the SDK test with -u.
import { pathId, WonkkaClient, type WonkkaOptions } from "./runtime.js";

export {
  paginate,
  VERSION,
  verifyWebhook,
  WonkkaConnectionError,
  WonkkaError,
  type WonkkaOptions,
} from "./runtime.js";

/** The door's answer for one person, at one moment. */
export type AccessCheck = {
  /** Send it as `access_check_id` to register the check-in. */
  id: string;
  object: "access_check";
  location_id: string;
  /** Whether the door opens for them now. */
  allowed: boolean;
  /** Why. `membership_current` lets them in. `no_subscription`: not a member. `access_not_included`: their plan does not cover visits. `membership_not_started`: it starts later. `expired_membership`: the paid period ended, even while the plan's days to pay still run. `benefit_exhausted`: no visits left. `record_required`: the business asks for a record (a medical clearance, for example) they have not given or that expired. `inactive_subscription`: `past_due`, paused, cancelled, or held by a payment dispute. `customer_not_found`: nobody with that document or code. `ambiguous_document`: several customers share the document, so nobody is named. */
  reason_code: "membership_current" | "no_subscription" | "access_not_included" | "membership_not_started" | "expired_membership" | "benefit_exhausted" | "record_required" | "inactive_subscription" | "customer_not_found" | "ambiguous_document";
  /** Who it is. Null when nobody was found. */
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  } | null;
  /** The membership that decided it. Null when the customer has none. */
  membership: Membership | null;
  /** A moment in UTC, in ISO 8601. */
  checked_at: string;
};

export type AccessCheckCreate = {
  /** The document number the person shows. */
  document?: string;
  /** The member's access code, as Wonkka gave it to them. */
  access_code?: string;
  /** The customer's `id`, or `ext:` followed by your `external_id`, when your system already knows who it is. */
  customer_id?: string;
};

/** The workspace and the API key behind a request. */
export type Account = {
  object: "account";
  /** `test` for a `wk_test_` key: the sandbox, where no money moves and no real customer is written to. `live` for a `wk_live_` key. */
  environment: "live" | "test";
  workspace: {
    id: string;
    name: string;
    /** ISO 3166-1 alpha-2 country the business sells in. */
    country: string;
    /** ISO 4217 currency of every price in the workspace. */
    currency: string;
    timezone: string;
    /** The business's logo. Null when it has none. */
    logo_url: string | null;
    /** The business's public site, where its customers see what it sells: on its own domain when it has one, else on Wonkka's. Null until the business publishes it. */
    site_url: string | null;
  };
  /** What the workspace has switched on in the locations the key reaches. An endpoint of a module that is off answers with its `*.not_enabled` error. */
  modules: Array<"reservations" | "rentals" | "classes" | "memberships" | "access" | "commerce" | "counter" | "dining" | "work_orders" | "records" | "payments" | "staff" | "resources" | "analytics" | "advanced_catalog" | "satisfaction_surveys" | "automatic_printing" | "electronic_invoicing">;
  api_key: {
    id: string;
    name: string;
    scopes: Array<"locations:read" | "products:read" | "products:write" | "customers:read" | "customers:write" | "customers.notes:read" | "customers.notes:write" | "records:read" | "records:write" | "conversations:read" | "conversations:write" | "messages:read" | "surveys:read" | "assistant.knowledge:read" | "assistant.knowledge:write" | "orders:read" | "orders:write" | "bookings:read" | "bookings:write" | "services:write" | "classes:read" | "classes:write" | "memberships:read" | "memberships:write" | "work_orders:read" | "work_orders:write" | "dining:read" | "dining:write" | "access:read" | "access:write" | "payments:read" | "payments:write" | "refunds:write" | "invoices:read" | "events:read" | "webhooks:read" | "webhooks:write">;
    /** The only location the key reaches, or null when it reaches all. */
    location_id: string | null;
  };
};

/** Something a customer brings to the business, with its history of work orders. */
export type Asset = {
  id: string;
  object: "asset";
  location_id: string;
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  };
  kind: {
    id: string;
    name: string;
  };
  /** How it reads, built from its kind's title fields. */
  title: string;
  /** Its values, by the `id` of each field of its kind. */
  values: {};
  notes: string | null;
  maintenance: {
    off: true;
  } | {
    every_months?: number;
    /** Needs `every_months` too. */
    every_reading?: number;
  } | null;
  /** The reading at its last visit. */
  last_reading: number | null;
  /** When its last work order was delivered. */
  last_service_at: string | null;
  /** When its next maintenance is due. Null when no rule applies. */
  next_maintenance_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type AssetCreate = {
  /** The location it is for. Required only when the workspace has several locations and the API key is not limited to one. */
  location_id?: string;
  /** Whose it is: the customer's `id`, or `ext:` followed by your `external_id`. */
  customer_id: string;
  kind_id: string;
  /** Its values, by the `id` of each field of its kind. Fields the kind does not have are left out. */
  values: {};
  notes?: string | null;
  maintenance?: {
    off: true;
  } | {
    every_months?: number;
    /** Needs `every_months` too. */
    every_reading?: number;
  } | null;
};

/** A kind of thing customers bring to the business (a vehicle, an air conditioner), with the fields it keeps. */
export type AssetKind = {
  id: string;
  object: "asset_kind";
  location_id: string;
  name: string;
  /** What the business keeps about each asset of this kind. An asset's `values` are keyed by these `id`s. */
  fields: Array<{
    id: string;
    label: string;
    /** `reading` is the counter maintenance follows (kilometres, hours): a kind has one at most. */
    type: "text" | "number" | "reading";
    /** The reading's unit. Null for other fields. */
    unit: string | null;
    /** Whether the field's value is part of the asset's `title`. */
    in_title: boolean;
  }>;
  /** How often an asset of this kind is due for maintenance, whichever comes first. Null when it has no rule. */
  maintenance: {
    every_months: number | null;
    /** Every so much of the reading, when it keeps one. */
    every_reading: number | null;
    /** The service the maintenance reminder offers. */
    service_id: string | null;
  } | null;
};

export type AssetKindList = {
  object: "list";
  data: Array<AssetKind>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type AssetList = {
  object: "list";
  data: Array<Asset>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type AssetUpdate = {
  /** Another kind for it. Left out: the one it has. */
  kind_id?: string;
  /** Its values, by the `id` of each field of its kind. Fields the kind does not have are left out. */
  values: {};
  /** Left out: as it is. Null clears it. */
  notes?: string | null;
  maintenance?: {
    off: true;
  } | {
    every_months?: number;
    /** Needs `every_months` too. */
    every_reading?: number;
  } | null;
};

/** What a location's assistant knows about the business beyond its catalog and agenda: its policies and frequent questions. An answer left empty is one the business did not write. */
export type AssistantKnowledge = {
  object: "assistant_knowledge";
  location_id: string;
  /** What the business is and does, in its own words. */
  business_description: string;
  /** What happens when a customer cancels or does not come. */
  cancellation_policy: string;
  /** How returns and exchanges of products work. */
  returns_policy: string;
  /** How to get there and what to bring. */
  arrival_instructions: string;
  /** Where else the business can be reached. */
  alternate_contact: string;
  /** The opening hours as the business tells them, beside the ones it set in Wonkka. */
  business_hours: string;
  /** When the assistant should leave the conversation to a person. */
  escalation_rules: string;
  /** How the business picks a product the customer did not name exactly. */
  product_choice: string;
  /** The questions customers ask most, each answered. */
  faqs: Array<{
    id: string;
    question: string;
    answer: string;
  }>;
  /** Topics the assistant always passes to a person instead of answering, from a closed list. `discount_request`: the customer asks for a discount or a better price. `refund_or_return`: a refund, a return or an exchange. `payment_problem`: a payment that failed, was charged twice or did not arrive. `large_order`: buying wholesale or a large quantity. `custom_quote`: a quote for an event, a group or something not in the catalog. `health_question`: a health or medical question, or whether a treatment suits them. `job_or_supplier`: working at the business, selling to it or offering a partnership. */
  handoff_topics: Array<"discount_request" | "refund_or_return" | "payment_problem" | "large_order" | "custom_quote" | "health_question" | "job_or_supplier">;
};

export type AssistantKnowledgeWrite = {
  /** What the business is and does, in its own words. */
  business_description?: string;
  /** What happens when a customer cancels or does not come. */
  cancellation_policy?: string;
  /** How returns and exchanges of products work. */
  returns_policy?: string;
  /** How to get there and what to bring. */
  arrival_instructions?: string;
  /** Where else the business can be reached. */
  alternate_contact?: string;
  /** The opening hours as the business tells them, beside the ones it set in Wonkka. */
  business_hours?: string;
  /** When the assistant should leave the conversation to a person. */
  escalation_rules?: string;
  /** How the business picks a product the customer did not name exactly. */
  product_choice?: string;
  /** The whole list of frequent questions: it replaces the one there was. */
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
  /** Topics the assistant always passes to a person instead of answering, from a closed list. `discount_request`: the customer asks for a discount or a better price. `refund_or_return`: a refund, a return or an exchange. `payment_problem`: a payment that failed, was charged twice or did not arrive. `large_order`: buying wholesale or a large quantity. `custom_quote`: a quote for an event, a group or something not in the catalog. `health_question`: a health or medical question, or whether a treatment suits them. `job_or_supplier`: working at the business, selling to it or offering a partnership. The list replaces the one there was; send it empty to pass none. */
  handoff_topics?: Array<"discount_request" | "refund_or_return" | "payment_problem" | "large_order" | "custom_quote" | "health_question" | "job_or_supplier">;
};

/** The times a service can still be booked, on one day or over a few. */
export type Availability = {
  object: "availability";
  service_id: string;
  /** The day read, or the first one of a range. */
  date: string;
  /** The last day read: the same as `date` when one day was asked for. */
  date_to: string;
  /** The location's time zone, which `date` is read in. */
  timezone: string;
  slots: Array<{
    /** A moment in UTC, in ISO 8601. */
    starts_at: string;
    /** A moment in UTC, in ISO 8601. */
    ends_at: string;
    /** Who is free at that time, for a service that needs a professional; empty otherwise. */
    professional_ids: Array<string>;
    /** The units free at that time, for a service booked by unit; empty otherwise. */
    resource_ids: Array<string>;
  }>;
  /** For a rental by dates, the period `rental_starts` counts and prices: the one asked for, or the rental's own. What `POST /bookings` takes as `stay_unit`. Null for a service booked by the hour. */
  stay_unit: "day" | "night" | "week" | "half_month" | "month" | null;
  /** For a rental by dates (the service's `rental_terms`), the dates it can start on; its `slots` are empty. Lengths go up to 30 unless its minimum or the `stay_units` asked for is longer. Null for a service booked by the hour. */
  rental_starts: Array<{
    /** The date it can start on, in the location's time zone. */
    date: string;
    /** When it is handed over that day: what `POST /bookings` takes as `starts_at`. */
    starts_at: string;
    /** Each length it can be rented for from that date, with its list price for all of it. It may skip one: one night can be taken or end on a closed day while two are fine. */
    lengths: Array<{
      /** How many periods: what `POST /bookings` takes as `stay_units`. */
      stay_units: number;
      /** A moment in UTC, in ISO 8601. */
      ends_at: string;
      price: Money;
    }>;
  }> | null;
};

/** A stretch of time the agenda takes no bookings in: a closure of the location, or time off of a professional or a unit. */
export type Block = {
  id: string;
  object: "block";
  location_id: string;
  /** What it closes: the whole location, one professional's agenda or one unit. */
  scope: "location" | "professional" | "resource";
  professional: {
    id: string;
    name: string;
  } | null;
  resource: {
    id: string;
    name: string;
  } | null;
  /** A moment in UTC, in ISO 8601. */
  starts_at: string;
  /** A moment in UTC, in ISO 8601. */
  ends_at: string;
  /** Why, as the customers who ask for that time are told. */
  reason: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type BlockCreate = {
  /** When it starts, in ISO 8601. */
  starts_at: string;
  /** When it ends, in ISO 8601: after `starts_at`, in the future and at most a year later. */
  ends_at: string;
  /** Only this professional's agenda. Left out with `resource_id`, the whole location closes. */
  professional_id?: string;
  /** Only this unit. Not together with `professional_id`. */
  resource_id?: string;
  /** Why, as the customers who ask for that time are told. */
  reason?: string;
  /** Whether the classes it takes off the agenda are left for their members with a fixed slot to make up another day. `false` for the business's own holidays, when nobody gets a class back. */
  makeups?: boolean;
};

export type BlockDeleted = {
  id: string;
  object: "block";
  deleted: true;
};

export type BlockList = {
  object: "list";
  data: Array<Block>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A time a customer reserved. */
export type Booking = {
  id: string;
  object: "booking";
  /** The booking's number, as the business and the customer read it. */
  reference: string;
  /** Your own id for it, when your system created it through the API. */
  external_id: string | null;
  location_id: string;
  /** `pending_payment` holds the time while the customer pays; `confirmed` is booked; `completed` already happened; `canceled` and `expired` freed the time. */
  status: "pending_payment" | "confirmed" | "completed" | "canceled" | "expired";
  /** An appointment with the business, or something it rents out. */
  kind: "appointment" | "rental";
  service: {
    id: string;
    name: string;
  };
  /** Who attends it, when the service has someone. */
  professional: {
    id: string;
    name: string;
  } | null;
  /** The unit it takes (a court, a room), when the service is booked by unit. */
  resource: {
    id: string;
    name: string;
  } | null;
  /** A moment in UTC, in ISO 8601. */
  starts_at: string;
  /** A moment in UTC, in ISO 8601. */
  ends_at: string;
  /** What a rental by dates was booked in; null for any other booking. */
  stay_unit: "day" | "night" | "week" | "half_month" | "month" | null;
  /** How many periods it was booked for; null for any other booking. */
  stay_units: number | null;
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  } | null;
  /** Who comes, when it is not the customer who booked. */
  attendee_name: string | null;
  /** Where the business goes, for a service it gives at the customer's address. Null when the customer comes to the business. */
  visit: {
    address: string;
    /** How to find or enter it: the floor, the doorbell. */
    details: string | null;
    latitude: number | null;
    longitude: number | null;
  } | null;
  /** Whether the customer came, as the team marked it once the time started. Null while nobody said: it is not a no-show by default. */
  attendance: "attended" | "no_show" | null;
  /** When the customer confirmed they are coming, from a reminder. Null until they do, and again when the booking moves to another time. */
  customer_confirmed_at: string | null;
  /** What the business asks ahead to hold the time, when it asks for a deposit; null when it asks for nothing or for the full price. */
  deposit: Money | null;
  /** A public page of the booking, with the links that add it to the customer's calendar. */
  calendar_url: string | null;
  total: Money;
  /** What the business collected and still keeps, online or by hand: everything collected less `refunded`. */
  paid: Money;
  /** What was given back to the customer, of what they had paid. */
  refunded: Money;
  /** What is still owed: `total` less everything collected, which is `paid` plus `refunded`, and never below 0. A refund does not reopen the debt: paid in full and then refunded in full, it reads `paid` 0, `refunded` the total and `balance` 0. */
  balance: Money;
  source: "whatsapp" | "dashboard" | "import" | "api" | "system";
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
  canceled_at: string | null;
};

export type BookingAttendance = {
  /** `attended`: the customer came. `no_show`: they did not. `clear`: takes the mark back, and the booking's `attendance` reads null again. */
  attendance: "attended" | "no_show" | "clear";
};

export type BookingCancel = {
  /** Why it is cancelled. The customer reads it. */
  reason: string;
  /** Whether the customer is told on WhatsApp. Left out, they are. */
  notify_customer?: boolean;
};

export type BookingCreate = {
  /** Your own id for the booking. Sending the same one again creates nothing new and answers with the booking already made, so a retry is safe. An id another kind of record holds, or a record outside the key's location, is refused with `request.invalid` on `external_id`; so is the same id sent for a different customer by a key without `bookings:read`. */
  external_id?: string;
  /** Who books: the customer's `id`, or `ext:` followed by your `external_id`. Create the customer first with `PUT /customers/{id}`. */
  customer_id: string;
  /** Who comes, when it is not the customer who books, such as their son. The team sees the name on the booking, and the records the business asks for are that person's. The confirmation and the payment stay the customer's. */
  attendee_name?: string;
  service_id: string;
  /** Where the business goes. Required when the service's `place` is `customer`, and not read for any other. The zones the business serves bind only what customers book on their own, so check them before booking. */
  visit?: {
    address: string;
    /** How to find or enter it: the floor, the doorbell. */
    details?: string;
    latitude?: number;
    longitude?: number;
  };
  /** When it starts, in ISO 8601. For a rental by dates, any time of the date it starts on, in the location's time zone: its hours are the rental's own. */
  starts_at: string;
  /** When it ends. Left out, the service's own duration decides. Not read when `stay_units` is sent. For a rental by dates, any time of the date it ends on: without `stay_unit`, the booking takes the cheapest of the periods it is sold by that goes exactly from one date to the other. */
  ends_at?: string;
  /** How many periods of `stay_unit`, for a rental by dates (the service's `rental_terms`). Left out, they are counted from `starts_at` to `ends_at` and, without an end, it is the fewest the rental takes. Sent for anything else, the booking is refused. */
  stay_units?: number;
  /** Which of the periods the rental is sold by: the `unit` of its `rental_terms` or of one in `other_rates`, at that one's price. Left out, it is the rental's own `unit`, or the cheapest that fits when only `ends_at` is sent. Any other, or one sent for a service not rented by dates, is refused. */
  stay_unit?: "day" | "night" | "week" | "half_month" | "month";
  /** Who attends it. Required when the service needs a professional. */
  professional_id?: string;
  /** The unit it takes, for a service booked by unit. Left out, the first free one is given. */
  resource_id?: string;
  /** A discount code of the business. One that does not exist or no longer applies refuses the booking. */
  discount_code?: string;
  /** How the customer pays ahead, one of the service's `payment_methods`. A booking with something to pay ahead (the service's `prepayment`, or the deposit the business asks of a customer who missed or moved bookings) then waits as `pending_payment`, and the customer gets the payment request on WhatsApp; one with nothing to pay ahead is confirmed, at that way's price. Left out, the customer pays at the place and the booking is confirmed, but only when nothing has to be paid ahead: a booking that has to be is refused with `booking.rejected`, so leaving this out never skips a prepayment. Where the location takes no payment ahead (the service's `payment_methods` is empty), such a booking is made as `pending_payment` and waits for its payment, which `GET /payments` lists, to be confirmed with `POST /payments/{id}/confirm`. */
  payment_method?: "online" | "online_transfer" | "bank_transfer";
  /** For a system the team operates, such as the front desk's: `true` books as the team would in the panel. The minimum notice, the booking window and the records the business requires before booking, which bind only what customers book on their own, are not applied; the deposit asked of a customer who missed or moved bookings is not asked; and `payment_method` can be left out of a booking whose service has a `prepayment`: the customer pays at the place, and the booking waits as `pending_payment` until its payment, which `GET /payments` lists, is confirmed with `POST /payments/{id}/confirm`, as when the team picks paying at the place. The panel has no way to confirm such a booking unpaid, so neither does this. Left out, `false`. */
  override_rules?: boolean;
};

/** Several bookings made in one request. */
export type BookingGroup = {
  object: "booking_group";
  /** The bookings made, in the order they were sent. */
  bookings: Array<Booking>;
  /** The bookings that were not made while others of the group were: one that lost its time to someone else just then, or that a rule checked only when it is made refused (its discount code, its payment ahead). The answer is still a 200. Empty almost always. */
  rejected: Array<{
    /** The position of the booking in `items`, from 0. */
    index: number;
    /** Why it was not made, in the workspace's language. */
    detail: string;
  }>;
};

export type BookingGroupCreate = {
  /** The bookings to make, each as `POST /bookings` takes it, for one customer or several. */
  items: Array<BookingCreate>;
};

export type BookingList = {
  object: "list";
  data: Array<Booking>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type BookingPayment = {
  /** How the customer paid. */
  method: "cash" | "bank_transfer" | "card" | "other";
  /** What was collected. Left out, it is everything the booking still owes. */
  amount?: {
    amount: number;
    currency: string;
  };
  /** Your id for the payment. Sending the same one again records nothing new, so a retry is safe. */
  external_id?: string;
  note?: string;
  /** Whether the customer gets the receipt on WhatsApp. Left out, the business's own rule decides. */
  notify_customer?: boolean;
};

/** A booking repeated on other dates, date by date. */
export type BookingRepeat = {
  object: "booking_repeat";
  /** The booking repeated. */
  booking_id: string;
  /** Each date asked for, in order. */
  dates: Array<{
    /** A moment in UTC, in ISO 8601. */
    starts_at: string;
    /** `booked` carries its `booking`; `unavailable` was not booked, and `detail` says why. */
    status: "booked" | "unavailable";
    booking: Booking | null;
    detail: string | null;
  }>;
};

export type BookingRepeatCreate = {
  /** For a series: how often it comes back after the booking, always at the same local time. `week` and `two_weeks` keep its weekday; `month` its day of the month, or the last one of a shorter month. Send it with `count`, or send `starts_at` instead. */
  every?: "week" | "two_weeks" | "month";
  /** With `every`: how many bookings to add, the one that is repeated aside. Dates that already passed are skipped, so an old booking repeats from the next date on. */
  count?: number;
  /** To book it again at times of your choice, in ISO 8601: one to duplicate the booking, several for dates with no fixed interval. Send it instead of `every` and `count`. */
  starts_at?: Array<string>;
  /** Who attends the copies. Left out, the same person. */
  professional_id?: string;
  /** The unit the copies take. Left out, the same one when the customer chooses the unit of that service, or the first free one when they do not. */
  resource_id?: string;
  /** For a system the team operates: `true` books as the team would in the panel, as in `POST /bookings`. The minimum notice, the booking window and the records the business requires are not applied. Left out, `false`. */
  override_rules?: boolean;
  /** What to do with a date that cannot be booked. Left out or `false`, none is booked and the error's `issues` say which dates and why; `true` books the others and marks that one `unavailable`. */
  skip_unavailable?: boolean;
  /** How the customer pays each copy ahead, as in `POST /bookings`: each one with something to pay ahead waits as `pending_payment` with a payment request of its own. */
  payment_method?: "online" | "online_transfer" | "bank_transfer";
  /** Your own id for the repetition. Each booking gets it as its `external_id`, followed by `:` and its local start (`SERIE-12:2026-12-08T12:00`), so sending the same dates again answers with the bookings already made. */
  external_id?: string;
};

/** The dates a booking can be repeated on. Nothing is booked. */
export type BookingRepeatPreview = {
  object: "booking_repeat_preview";
  /** The booking repeated. */
  booking_id: string;
  /** Each date asked for, in order. */
  dates: Array<{
    /** A moment in UTC, in ISO 8601. */
    starts_at: string;
    /** A moment in UTC, in ISO 8601. */
    ends_at: string;
    /** Whether the booking can be repeated then. */
    available: boolean;
    /** Why it cannot: the time is taken, outside the hours or beyond what customers may book. Null when it can. */
    detail: string | null;
  }>;
};

export type BookingRepeatPreviewCreate = {
  /** For a series: how often it comes back after the booking, always at the same local time. `week` and `two_weeks` keep its weekday; `month` its day of the month, or the last one of a shorter month. Send it with `count`, or send `starts_at` instead. */
  every?: "week" | "two_weeks" | "month";
  /** With `every`: how many bookings to add, the one that is repeated aside. Dates that already passed are skipped, so an old booking repeats from the next date on. */
  count?: number;
  /** To book it again at times of your choice, in ISO 8601: one to duplicate the booking, several for dates with no fixed interval. Send it instead of `every` and `count`. */
  starts_at?: Array<string>;
  /** Who attends the copies. Left out, the same person. */
  professional_id?: string;
  /** The unit the copies take. Left out, the same one when the customer chooses the unit of that service, or the first free one when they do not. */
  resource_id?: string;
  /** For a system the team operates: `true` books as the team would in the panel, as in `POST /bookings`. The minimum notice, the booking window and the records the business requires are not applied. Left out, `false`. */
  override_rules?: boolean;
};

export type BookingReschedule = {
  /** When it starts now, in ISO 8601. The booking keeps its length. A rental by dates moves to that date, in the location's time zone, and keeps its hours too. */
  starts_at: string;
  /** Who attends it now. Left out, the same person. */
  professional_id?: string;
  /** The unit it takes now. Left out, the same one. */
  resource_id?: string;
  /** Whether the customer is told on WhatsApp. Left out, they are. */
  notify_customer?: boolean;
};

/** The rules a location takes bookings by. Free times and new bookings already follow them. */
export type BookingSettings = {
  object: "booking_settings";
  location_id: string;
  /** The location's time zone, which its hours are read in. */
  timezone: string;
  /** When the location is usually open each week. An hours change (`GET /hours-changes`) replaces it on its dates. A professional or a unit with hours of their own follows those instead, kept inside an hours change of the location on its dates. */
  opening_hours: Array<{
    /** The day of the week, from 0 (Sunday) to 6 (Saturday). */
    day_of_week: number;
    /** When it opens, as `HH:MM` in the location's time zone. */
    start_time: string;
    /** When it closes, as `HH:MM` in the location's time zone. */
    end_time: string;
  }>;
  /** How many days ahead a booking can be made: today and this many days after it. Null: no limit. */
  booking_window_days: number | null;
  /** How long before it starts a time can still be booked. 0: any time that has not passed. */
  min_notice_minutes: number;
  /** Whether a time the customer picks in the chat waits for their confirmation before it is booked. A booking made through the API is booked at once. */
  confirmation_required: boolean;
  /** How many bookings of services without a professional or a unit may overlap at the location. */
  concurrent_limit: number;
};

/** A shift of the counter's till, from the cash it opened with to the cash counted at its close. */
export type CashShift = {
  id: string;
  object: "cash_shift";
  location_id: string;
  /** `open` while the till is taking money, `closed` once its cash was counted. */
  status: "open" | "closed";
  /** A moment in UTC, in ISO 8601. */
  opened_at: string;
  /** Who opened the till, by their name in the workspace. */
  opened_by: string | null;
  closed_at: string | null;
  closed_by: string | null;
  /** The cash the till started with. */
  opening_cash: Money;
  /** What the location was paid during the shift, one per thing paid: the counter's sales and charges, and the fees, bookings or classes recorded in cash, by card or otherwise, from the panel or through this API. A transfer recorded outside the counter is not in it: it is in the bank, not the drawer. */
  sales_count: number;
  /** What those payments took, every way of paying together. */
  sales_total: Money;
  /** The cash there should be: opening cash, cash taken and cash added, less cash taken out. While open, as it is now. */
  expected_cash: Money;
  /** The cash counted when the till was closed. */
  counted_cash: Money | null;
  /** Counted less expected: above zero there was more cash than there should be, below zero less. */
  difference: Money | null;
  /** What the team wrote when closing, such as why cash was missing. */
  notes: string | null;
};

/** A till shift with what it took by each way of paying and by what it paid, and the cash moved by hand. */
export type CashShiftDetail = {
  id: string;
  object: "cash_shift";
  location_id: string;
  /** `open` while the till is taking money, `closed` once its cash was counted. */
  status: "open" | "closed";
  /** A moment in UTC, in ISO 8601. */
  opened_at: string;
  /** Who opened the till, by their name in the workspace. */
  opened_by: string | null;
  closed_at: string | null;
  closed_by: string | null;
  /** The cash the till started with. */
  opening_cash: Money;
  /** What the location was paid during the shift, one per thing paid: the counter's sales and charges, and the fees, bookings or classes recorded in cash, by card or otherwise, from the panel or through this API. A transfer recorded outside the counter is not in it: it is in the bank, not the drawer. */
  sales_count: number;
  /** What those payments took, every way of paying together. */
  sales_total: Money;
  /** The cash there should be: opening cash, cash taken and cash added, less cash taken out. While open, as it is now. */
  expected_cash: Money;
  /** The cash counted when the till was closed. */
  counted_cash: Money | null;
  /** Counted less expected: above zero there was more cash than there should be, below zero less. */
  difference: Money | null;
  /** What the team wrote when closing, such as why cash was missing. */
  notes: string | null;
  /** What the shift took by each way of paying: as it was counted once closed, as it is now while open. `mercado_pago`, `cresium` and `stripe` are payments the buyer made live on screen through the business's Mercado Pago, Cresium or Stripe account (QR, checkout link, CVU transfer); they never count as cash in the drawer. */
  by_method: Array<{
    method: "cash" | "bank_transfer" | "card" | "other" | "mercado_pago" | "cresium" | "stripe";
    amount: Money;
  }>;
  /** What the shift took by what it paid: as it was counted once closed, as it is now while open. */
  by_origin: Array<{
    /** What was paid: `sale` a counter sale, `order` an order placed elsewhere, `appointment` a booking, `rental` a rented resource, `class` a class, `membership` a membership fee, `other` a payment asked for on its own. */
    origin: "sale" | "order" | "appointment" | "rental" | "class" | "membership" | "other";
    amount: Money;
    /** How many things were paid. */
    count: number;
  }>;
  /** Cash the team added by hand. */
  cash_in: Money;
  /** Cash the team took out by hand. */
  cash_out: Money;
  /** Cash added or taken out by hand, newest first. */
  movements: Array<{
    id: string;
    kind: "in" | "out";
    amount: Money;
    reason: string;
    /** A moment in UTC, in ISO 8601. */
    created_at: string;
  }>;
};

export type CashShiftList = {
  object: "list";
  data: Array<CashShift>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A group of products in a location's catalog. */
export type Category = {
  id: string;
  object: "category";
  location_id: string;
  name: string;
  description: string | null;
  /** Whether the catalog still lists it. */
  active: boolean;
  /** Where the business put it in the catalog, lowest first. */
  position: number;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type CategoryList = {
  object: "list";
  data: Array<Category>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** One entry of a customer to a location. */
export type CheckIn = {
  id: string;
  object: "check_in";
  location_id: string;
  /** `valid` came in with their membership; `override` was let in by the team though the door refused; `voided` was set aside and never counted. */
  status: "valid" | "override" | "voided";
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  };
  /** The membership the visit counts on, when there is one. */
  membership_id: string | null;
  access_check_id: string | null;
  override_reason: string | null;
  /** A moment in UTC, in ISO 8601. */
  checked_in_at: string;
};

export type CheckInCreate = {
  /** The `id` of the access check that let them in. */
  access_check_id: string;
  /** Why someone the door refused is let in anyway. Required for a check that was not `allowed`; such a check-in spends no visit. */
  override_reason?: string;
};

export type CheckInList = {
  object: "list";
  data: Array<CheckIn>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type ClassCancel = {
  /** Why it is cancelled. Everyone enrolled reads it. */
  reason: string;
  /** Whether everyone enrolled is told on WhatsApp. Left out, they are. */
  notify_customers?: boolean;
  /** Whether every member with a fixed slot in it keeps the class to make up another day. Left out, they do. */
  makeups?: boolean;
};

export type ClassList = {
  object: "list";
  data: Array<ClassSession>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A class's weekly schedule: the days and time it runs. Its classes are written ahead from it, and members keep their fixed days on it. */
export type ClassSchedule = {
  id: string;
  object: "class_schedule";
  location_id: string;
  service: {
    id: string;
    name: string;
  };
  professional: {
    id: string;
    name: string;
  } | null;
  /** The days it runs, from 0 (Sunday) to 6 (Saturday). */
  weekdays: Array<number>;
  /** When it starts, as `HH:MM` in `timezone`. */
  start_time: string;
  duration_minutes: number;
  capacity: number;
  timezone: string;
  starts_on: string;
  /** The last day it runs. Null while it has no end. */
  ends_on: string | null;
  status: "active" | "ended";
  /** When its next class starts. Null when none is ahead. */
  next_class_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type ClassScheduleList = {
  object: "list";
  data: Array<ClassSchedule>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A group class of the catalog, with what a seat costs. */
export type ClassService = {
  id: string;
  object: "class_service";
  location_id: string;
  name: string;
  /** Other names customers use for it; the WhatsApp assistant understands them and its search finds it by them. Up to 8, 40 characters each. */
  alternate_names: Array<string>;
  description: string | null;
  duration_minutes: number | null;
  /** How many people a session takes, unless one says otherwise. */
  capacity: number | null;
  /** What a single class costs today. */
  price: Money;
  /** What a trial class costs. Null when the class offers none. */
  trial_price: Money | null;
  /** The next list price the business scheduled, which a class for that day or later already costs. Null when none is scheduled. */
  scheduled_price: {
    price: Money;
    /** The day it holds from, as `YYYY-MM-DD` in the location's time zone. */
    effective_on: string;
  } | null;
  /** Whether a session must have someone assigned to give it. */
  requires_professional: boolean;
  /** Who can give the class. */
  professionals: Array<{
    id: string;
    name: string;
  }>;
  /** Whether the business still offers it. */
  active: boolean;
};

export type ClassServiceList = {
  object: "list";
  data: Array<ClassService>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** One session of a group class, on a date, with its seats. */
export type ClassSession = {
  id: string;
  object: "class_session";
  location_id: string;
  /** `scheduled` is on; `canceled` will not happen. */
  status: "scheduled" | "canceled";
  /** The class that is given, as the catalog names it. */
  service: {
    id: string;
    name: string;
  };
  /** Who gives it, when someone is assigned. */
  professional: {
    id: string;
    name: string;
  } | null;
  /** A moment in UTC, in ISO 8601. */
  starts_at: string;
  /** A moment in UTC, in ISO 8601. */
  ends_at: string;
  /** The weekly schedule the class comes from (`GET /class-schedules`). Null for a class added on its own. */
  schedule_id: string | null;
  /** What one seat costs that day, taken as a single class (`kind: single`). */
  price: Money;
  /** What a trial class costs, when the class offers one. Null when it does not. */
  trial_price: Money | null;
  /** How full the class is right now. */
  seats: {
    capacity: number;
    /** Seats nobody else can take: people enrolled, and seats members keep with their fixed schedule. */
    taken: number;
    /** People in line for a seat that frees up. */
    waitlisted: number;
    /** Seats one more person can still take. */
    available: number;
  };
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
  canceled_at: string | null;
};

/** A contact's WhatsApp chat with the business as the panel's inbox lists it: who has it and whether it waits for a person. What was said is under its messages. */
export type Conversation = {
  id: string;
  object: "conversation";
  location_id: string;
  /** The customer the contact is. Null while they are not one yet. */
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  } | null;
  /** Who the business is talking to. */
  contact: {
    /** How the panel names the chat: the name the business saved the contact under, else the customer's name, their WhatsApp profile name or their number. */
    name: string;
    /** In E.164 format. Null when WhatsApp hides it. */
    phone: string | null;
  };
  /** `automated` while the assistant answers, `handoff` once it is the team's (the assistant asked for a person, or someone took it), and `resolved` after the team closed it. A resolved conversation the customer writes to again is `automated` again. */
  status: "automated" | "handoff" | "resolved";
  /** Who answers the customer right now. `team` while a person holds the conversation, and always where the assistant is switched off. */
  handled_by: "assistant" | "team";
  /** The person of the team who took the conversation in the panel. Null when nobody did. */
  held_by: {
    id: string;
    name: string;
  } | null;
  /** Until when the assistant stays out of the conversation; it moves on with each reply of the team. Null when there is no hold. */
  hold_until: string | null;
  /** Why the conversation waits for a person nobody has taken yet: the customer `requested` one, a `failure` on our side, they tapped to `reschedule` or `cancel` while a person had the chat, or what they asked went `unanswered`. Null otherwise. */
  handoff_reason: "requested" | "failure" | "reschedule" | "cancel" | "unanswered" | null;
  /** Who follows the case until it is resolved. Unlike `held_by`, it does not end with the hold. */
  responsible: {
    id: string;
    name: string;
  } | null;
  /** The labels the team put on the contact. */
  labels: Array<{
    id: string;
    name: string;
    color: string;
  }>;
  /** How many of the customer's messages the person who created the API key has not read in the panel yet, up to 100. Null inside an event, which nobody in particular reads. */
  unread: number | null;
  /** Whether the customer wrote in the last 24 hours. Only then does WhatsApp take a free-text message, so only then can one be sent here. */
  service_window_open: boolean;
  /** When that window closes. Null when it is closed. */
  service_window_closes_at: string | null;
  /** When the conversation last moved. */
  last_message_at: string;
  /** Who sent the last message, when it is known. */
  last_message_from: "customer" | "assistant" | "team" | null;
};

export type ConversationList = {
  object: "list";
  data: Array<Conversation>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** Someone the business serves. */
export type Customer = {
  id: string;
  object: "customer";
  /** Your own id for the customer. Unique in the workspace. Use it to address the customer as `ext:<external_id>`. */
  external_id: string | null;
  name: string | null;
  /** In E.164 format. */
  phone: string | null;
  email: string | null;
  /** The customer's identity document, when known. */
  document: {
    type: string;
    number: string;
  } | null;
  default_address: string | null;
  /** Whether the customer asked to stop receiving automated WhatsApp messages. */
  whatsapp_opted_out: boolean;
  /** Where the customer came from: they wrote on WhatsApp, the team added them in the panel (`dashboard`) or at the counter for a delivery, a spreadsheet import, this API, or Wonkka itself. */
  source: "whatsapp" | "dashboard" | "counter" | "import" | "api" | "system";
  /** Whether the customer can still take a trial class (`kind: trial`), where a class offers one: they have not taken theirs and were never a member. */
  trial_class_available: boolean;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

/** What a location knows about a customer from their history, as the panel's customer sheet shows it. */
export type CustomerInsights = {
  object: "customer_insights";
  customer_id: string;
  /** The location these figures were counted at. */
  location_id: string;
  /** Where the customer stands: `first_visit` has not come yet, `new` came a few times, `regular` keeps coming, and `lapsed` has been away for longer than they usually are. */
  segment: "first_visit" | "new" | "regular" | "lapsed";
  /** Whether Wonkka's automatic WhatsApp messages reach the customer at this location: `reachable`; `no_phone`; `opted_out`, they asked not to be written to; `not_allowed`, the business limited who the assistant talks to and they are left out; `automations_off`, the assistant is switched off. */
  whatsapp_status: "reachable" | "no_phone" | "opted_out" | "not_allowed" | "automations_off";
  /** Bookings, rentals and classes that already started and the customer kept. */
  visits: number;
  /** Visits the customer was marked absent from. */
  no_shows: number;
  /** Bookings and classes that were cancelled, by anyone. */
  canceled: number;
  /** The share of started visits the customer came to, from 0 to 1. Null before any. */
  attendance_rate: number | null;
  /** What the customer paid the location so far. */
  spent: Money;
  /** Past operations with a price and no payment recorded. Null when nothing is owed, or the location does not record payments. */
  unpaid: {
    /** How many past operations are still owed. */
    count: number;
    total: Money;
  } | null;
  first_visit_at: string | null;
  last_visit_at: string | null;
  /** When their next booking, rental or class starts. Null when none is ahead. */
  next_visit_at: string | null;
  /** Null until the customer came at least twice. */
  average_days_between_visits: number | null;
};

export type CustomerList = {
  object: "list";
  data: Array<Customer>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type CustomerLoyalty = {
  object: "customer_loyalty";
  customer_id: string;
  cards: Array<{
    program_id: string;
    program_name: string;
    stamps: number;
    stamps_required: number;
    /** Its rewards: each is a personal discount code, good at any checkout that takes a code (`discount_code` when quoting or creating an order). */
    rewards: Array<{
      code: string;
      /** `reserved` is held by a purchase waiting for its payment; `voided` was taken back by the business. */
      status: "available" | "reserved" | "redeemed" | "expired" | "voided";
      expires_at: string | null;
    }>;
  }>;
};

/** What the team keeps written about a customer. Private to the team: never shown to the customer or to the assistant. */
export type CustomerNotes = {
  object: "customer_notes";
  customer_id: string;
  /** Null when the team keeps none. */
  notes: string | null;
};

export type CustomerNotesWrite = {
  /** The notes as they should read from now on: they replace what was there. `null` or an empty text clears them. */
  notes: string | null;
};

/** That a customer has a record: which, from when and until when. What it says, its files and its signature are never part of the API. */
export type CustomerRecord = {
  id: string;
  object: "customer_record";
  location_id: string;
  /** Whose it is. Their name and phone are read from `GET /customers/{id}`, with its own scope. */
  customer: {
    id: string;
    external_id: string | null;
  };
  /** Who it is about, when it is someone the customer books for, such as their son. Null: the customer themselves. */
  attendee_name: string | null;
  /** The record type. */
  type: {
    id: string;
    /** What the business calls it. Null when the type is `restricted`. */
    name: string | null;
    /** Whether only some of the team may read its records. Its name then stays out of the API. */
    restricted: boolean;
  };
  /** The visit it was written for, when there is one. */
  booking_id: string | null;
  standing: "valid" | "expiring" | "expired";
  /** Whether it was signed. A signed record never changes. */
  signed: boolean;
  /** Whether the customer filled it in from a link. */
  filled_by_customer: boolean;
  /** The date on the record. */
  recorded_at: string;
  /** When it stops being valid. Null: never. */
  expires_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
};

export type CustomerRecordList = {
  object: "list";
  data: Array<CustomerRecord>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** How a customer stands with each record the business keeps. */
export type CustomerRecordStanding = {
  object: "customer_record_standing";
  customer_id: string;
  /** Who it is about, when it is someone the customer books for, such as their son. Null: the customer themselves. */
  attendee_name: string | null;
  location_id: string;
  types: Array<{
    /** The record type. */
    type: {
      id: string;
      /** What the business calls it. Null when the type is `restricted`. */
      name: string | null;
      /** Whether only some of the team may read its records. Its name then stays out of the API. */
      restricted: boolean;
    };
    /** Whether a booking or the door asks for it. */
    required: boolean;
    /** `missing`: never given. `valid`. `expiring`: valid, with 15 days or less left. `expired`. Null for a type written on each visit, which nobody owes. */
    standing: "missing" | "valid" | "expiring" | "expired" | null;
    /** When the one that lasts longest stops being valid, or stopped. Null when there is none or it never expires. */
    expires_at: string | null;
    /** The link the customer has and did not answer yet, if any. `POST /record-requests` gives its `url` again. */
    open_request: {
      id: string;
      /** A moment in UTC, in ISO 8601. */
      created_at: string;
      /** A moment in UTC, in ISO 8601. */
      expires_at: string;
    } | null;
  }>;
};

export type CustomerWrite = {
  name?: string | null;
  /** In E.164 format. */
  phone?: string | null;
  email?: string | null;
  document?: {
    type?: string;
    number: string;
  } | null;
  default_address?: string | null;
  /** Send `true` to record that the customer asked not to be written to: Wonkka stops its automatic WhatsApp messages to them. It cannot be cleared here: writing again is the customer's own decision. */
  whatsapp_opted_out?: true;
};

/** Where and when a location delivers. */
export type DeliveryOptions = {
  object: "delivery_options";
  location_id: string;
  /** The day the slots are read for. Null when the business has no delivery slots. */
  date: string | null;
  /** The location's time zone, which `date` is read in. */
  timezone: string;
  /** The zones the business delivers to. Empty when it drew none. */
  zones: Array<{
    /** Send it as `fulfillment.delivery_zone_id`. */
    id: string;
    name: string;
    /** The zone's own delivery fee. Null when it has none and the general fee applies. */
    fee: Money | null;
  }>;
  /** The delivery slots that run that day, earliest first. Empty when the business delivers at any time. */
  slots: Array<{
    /** Send it as `fulfillment.delivery_slot_id`. */
    id: string;
    name: string;
    /** A moment in UTC, in ISO 8601. */
    starts_at: string;
    /** A moment in UTC, in ISO 8601. */
    ends_at: string;
    /** What a delivery in it costs, for the zone asked about. Null when the slot does not go to that zone. */
    fee: Money | null;
    /** Deliveries it takes that day. Null is no limit. */
    capacity: number | null;
    /** Deliveries already in it. */
    booked: number;
    /** `open` takes the order. `full` reached its limit. `over` already ended. `closed`: the business is closed then. `not_here`: it does not go to that zone. `closed_for_orders`: too close to its start. */
    status: "open" | "full" | "over" | "closed" | "not_here" | "closed_for_orders";
  }>;
};

/** How a location's dining room works. */
export type DiningSettings = {
  object: "dining_settings";
  location_id: string;
  /** The location's time zone, which its hours are read in. */
  timezone: string;
  /** What each person who pays it is charged with a table's first order. Null when none is charged. Wonkka adds it by itself: never send it as an item. */
  cover: {
    name: string;
    price: Money;
    note: string | null;
  } | null;
  /** Whether an order a diner sends from the table's QR is paid before it goes to the kitchen. */
  pay_ahead: boolean;
  tips: {
    /** Whether a tip is suggested when a table is charged. */
    suggested: boolean;
    /** The percentages suggested, none of them chosen. */
    percents: Array<number>;
    /** The least a tip must be, where the country's law sets one: a payment with less is refused. Null elsewhere. */
    minimum_percent: number | null;
  };
  /** Whether the kitchen takes orders now. Null when it keeps no hours of its own. */
  kitchen: {
    open: boolean;
    /** When it stops taking orders, or takes them again. Null when that is not known. */
    changes_at: string | null;
  } | null;
  /** Who serves tables, for a bill and its tips. */
  waiters: Array<{
    id: string;
    name: string;
  }>;
  /** The parts of the room with tables. */
  areas: Array<{
    id: string;
    name: string;
    outdoors: boolean;
    covered: boolean;
    heated: boolean;
    /** Whether a customer may ask to sit there. */
    bookable: boolean;
  }>;
  reservations: {
    /** Whether customers can reserve a table. */
    enabled: boolean;
    /** How long a table is kept for whoever reserved it. */
    duration_minutes: number;
    /** The largest group that reserves on its own; the team arranges a bigger one. */
    max_guests: number;
    /** How long before it a time can still be reserved. */
    notice_minutes: number;
    /** How many days ahead a table can be reserved. */
    days_ahead: number;
    /** What the business asks per person to keep a table, taken off the bill. Null when it asks nothing. */
    deposit_per_guest: Money | null;
    /** A customer who cancels this many hours before gets the deposit back. Null: it is not returned. */
    refund_hours: number | null;
  };
};

/** A table of the dining room. */
export type DiningTable = {
  id: string;
  object: "table";
  location_id: string;
  /** Its name or number, as the team and its QR say it. */
  name: string;
  /** How many people it sits. */
  seats: number;
  floor: {
    id: string;
    name: string;
  };
  /** The part of the room it is in: a zone, the bar, or its floor when it is in none. Null when nothing says. */
  area: {
    id: string;
    name: string;
  } | null;
  /** What it needs now, the most urgent first: `new_order` has an order nobody accepted, `calling` asked for someone, `bill_requested` asked for the bill, `ready` has dishes to bring, `taken` is in use and needs nothing, and `free` has no open bill. */
  status: "free" | "taken" | "new_order" | "calling" | "bill_requested" | "ready";
  /** Its open bill. Null while it is free. */
  bill_id: string | null;
  /** The next reservation the team gave this table, when it is within three hours. */
  next_reservation_id: string | null;
  /** The digital menu for this table, which its QR opens: an order sent from it goes on the table's bill. Null when the business has no site. */
  menu_url: string | null;
};

export type DiningTableList = {
  object: "list";
  data: Array<DiningTable>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A code a customer types to get a discount. */
export type DiscountCode = {
  id: string;
  object: "discount_code";
  /** What the customer types, in upper case. */
  code: string;
  description: string | null;
  /** Only an `active` code can be used. */
  status: "draft" | "active" | "inactive" | "archived";
  discount: {
    type: "percentage" | "fixed";
    /** The share taken off, for `percentage`: 10 is 10%. */
    percent: number | null;
    /** The amount taken off the order, for `fixed`. */
    amount: Money | null;
  };
  /** The most it takes off one order; null is no cap. */
  max_discount: Money | null;
  /** What the order must add up to; null is any amount. */
  min_subtotal: Money | null;
  starts_at: string | null;
  ends_at: string | null;
  /** How many times it can be used in all; null is no limit. */
  max_uses: number | null;
  max_uses_per_customer: number | null;
  /** Purchases that were confirmed with it. */
  uses: number;
  /** `all` is anyone, `first_purchase` only who never bought, and `selected` the customers the business picked. */
  eligibility: "all" | "first_purchase" | "selected";
  /** Whether the assistant may offer it; otherwise the customer has to know it. */
  public: boolean;
};

export type DiscountCodeCreate = {
  /** Letters, digits, `-` and `_`. Stored in upper case; unique in the workspace. */
  code: string;
  description?: string;
  /** The share it takes off, from 0.01 to 100. Send this or `amount`. */
  percent?: number;
  /** The amount it takes off the order. Send this or `percent`. */
  amount?: {
    amount: number;
    /** Must be the workspace's currency. */
    currency: string;
  };
  /** The most it takes off one order. */
  max_discount?: {
    amount: number;
    /** Must be the workspace's currency. */
    currency: string;
  };
  /** What the order must add up to. */
  min_subtotal?: {
    amount: number;
    /** Must be the workspace's currency. */
    currency: string;
  };
  starts_at?: string;
  ends_at?: string;
  max_uses?: number;
  max_uses_per_customer?: number;
  /** Only for customers who never bought. Left out, anyone. */
  first_purchase_only?: boolean;
  /** Whether the assistant may offer it. Left out, it may; send `false` for a code only whoever has it knows. */
  public?: boolean;
  /** The ways of paying it is good for. Left out, any. */
  payment_methods?: Array<"online" | "online_transfer" | "bank_transfer" | "cash">;
  /** The products it discounts: each one's `id`, or `ext:` followed by your `external_id`. Left out with `category_ids`, everything. */
  product_ids?: Array<string>;
  category_ids?: Array<string>;
};

export type DiscountCodeList = {
  object: "list";
  data: Array<DiscountCode>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type DiscountCodeValidate = {
  code: string;
  /** Who would use it: the customer's `id`, or `ext:` followed by your `external_id`. */
  customer_id: string;
  items: Array<{
    /** The product's `id`, or `ext:` followed by your `external_id`. */
    product_id: string;
    quantity: number;
  }>;
  /** How the customer would pay; some codes are good for some ways only. */
  payment_method?: "online" | "online_transfer" | "bank_transfer" | "cash";
};

/** Whether a customer can use a discount code on some products. */
export type DiscountCodeValidation = {
  object: "discount_code_validation";
  code: string;
  valid: boolean;
  /** Why it cannot be used, when `valid` is false. `not_found`: no such code. `inactive`: switched off. `not_started` and `expired`: outside its dates. `minimum_not_reached`: the products add up to too little. `payment_method`: not for that way of paying. `not_eligible`: not for this customer. `limit_reached`: used up. `not_applicable`: none of the products take it. */
  reason: "not_found" | "inactive" | "not_started" | "expired" | "minimum_not_reached" | "payment_method" | "not_eligible" | "limit_reached" | "not_applicable" | "gift_card_used" | null;
  /** The reason as the customer is told, in the business's language. */
  message: string | null;
  /** What the products add up to at their list prices. */
  subtotal: Money;
  /** What the code would take off these products; 0 when it is not valid. An order's promotions may save more, and then the code is set aside: `POST /orders/quote` says what an order really pays. */
  discount: Money;
};

/** A chargeback: a customer contested a card payment with their bank. It is answered in the provider's own dashboard; the payment keeps its history. */
export type Dispute = {
  id: string;
  object: "dispute";
  payment_id: string;
  location_id: string;
  /** `open` waits for the bank's decision; `won` gave the money back to the business; `lost` kept it with the customer. */
  status: "open" | "won" | "lost";
  /** What the customer contested. */
  amount: Money;
  /** Why, as the provider reports it. */
  reason: string | null;
  /** Until when the business can send its evidence, in the provider's own dashboard. Null when the provider set no deadline. */
  evidence_due_at: string | null;
  /** When the provider reported the chargeback. */
  opened_at: string;
  resolved_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type DisputeList = {
  object: "list";
  data: Array<Dispute>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A customer's seat in a class. */
export type Enrollment = {
  id: string;
  object: "enrollment";
  /** The enrollment's number, as the business and the customer read it. Null while the person only waits in line. */
  reference: string | null;
  location_id: string;
  /** `enrolled` has a seat; `waitlisted` is in line for one; `canceled` gave it up. */
  status: "enrolled" | "waitlisted" | "canceled";
  /** The class the seat is in. */
  class_session: {
    id: string;
    service: {
      id: string;
      name: string;
    };
    /** A moment in UTC, in ISO 8601. */
    starts_at: string;
    /** A moment in UTC, in ISO 8601. */
    ends_at: string;
  };
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  };
  /** How many seats the customer took. */
  seats: number;
  /** Whether it is the customer's trial class. */
  trial: boolean;
  /** Whether the team marked that the customer did not come. The same as `attendance: no_show`. */
  no_show: boolean;
  /** Whether the customer came. `no_show`: the team marked them absent. `attended`: the class started and nobody marked them absent. Wonkka keeps only who was absent from a class, so `attended` is what every started class reads until someone is marked `no_show`: it does not mean anyone checked them in. Null while the class has not started, and for a place that is waiting or cancelled. */
  attendance: "attended" | "no_show" | null;
  /** Since when they wait in line, which is their place in it. Null for a seat taken right away. */
  waitlisted_at: string | null;
  /** Until when the seat that freed up is kept for them, while they are `waitlisted` and were offered it. Null when no offer is open. */
  offer_expires_at: string | null;
  /** Why the team cancelled it, in their words. Null when it is not cancelled, and when the customer gave it up or it ended by itself. */
  cancellation_reason: string | null;
  /** The membership that pays for the seat, when the customer's plan covers it. */
  membership_id: string | null;
  total: Money;
  /** What the business collected and still keeps, online or by hand: everything collected less `refunded`. */
  paid: Money;
  /** What was given back to the customer, of what they had paid. */
  refunded: Money;
  /** What is still owed: `total` less everything collected, which is `paid` plus `refunded`, and never below 0. A refund does not reopen the debt: paid in full and then refunded in full, it reads `paid` 0, `refunded` the total and `balance` 0. */
  balance: Money;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
  canceled_at: string | null;
};

export type EnrollmentAttendance = {
  /** `no_show`: they did not come, which gives the seat back. `attended` and `clear` do the same thing: both take that mark off. Wonkka keeps only who was absent from a class, so there is no separate "came" mark to set or to clear, and the enrollment's `attendance` reads `attended` afterwards. */
  attendance: "attended" | "no_show" | "clear";
};

export type EnrollmentCancel = {
  /** Why it is cancelled. The customer reads it. */
  reason: string;
  /** Whether the customer is told on WhatsApp. Left out, they are. */
  notify_customer?: boolean;
  /** For a member's class from their fixed days: `true` leaves it to make up another day, `false` does not. Left out, the plan's rules decide. */
  makeup?: boolean;
};

export type EnrollmentCreate = {
  /** Who takes the seat: the customer's `id`, or `ext:` followed by your `external_id`. Create the customer first with `PUT /customers/{id}`. */
  customer_id: string;
  /** The class, from `GET /classes`. */
  class_session_id: string;
  /** `single` is one class at the class's price that day. `trial` is the customer's trial class, at the trial price, where the class offers one and they have not taken theirs. `makeup` seats a member in place of a class of their fixed schedule they skipped (`makeup_of_class_session_id`), covered by their plan. `membership` seats a member with their plan in a class outside their fixed schedule: it takes one use of the benefit that covers the class, of that class's week or of the period, and charges nothing. Left out, `single`. */
  kind?: "single" | "trial" | "makeup" | "membership";
  /** With `kind: makeup`, the class the member skipped and makes up here: a `class_session_id` of their membership's `makeups`. */
  makeup_of_class_session_id?: string;
  /** With `kind: membership`, the membership whose plan pays for the seat. Left out, the customer's membership that covers the class. */
  membership_id?: string;
  /** What to do when the class is full: `true` puts the customer in line (`status: waitlisted`), and Wonkka offers them the seat on WhatsApp when one frees up. Left out, a full class answers `enrollment.rejected`. With `kind: membership` the plan has to cover the class now, and its use is taken, checked again, when they take the seat they are offered. A trial class and a make-up never wait in line. */
  waitlist?: boolean;
};

export type EnrollmentList = {
  object: "list";
  data: Array<Enrollment>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type EnrollmentMove = {
  /** The class they come to instead: another session of the same class, from `GET /classes`. */
  class_session_id: string;
};

export type EnrollmentPayment = {
  /** How the customer paid. */
  method: "cash" | "bank_transfer" | "card" | "other";
  /** What was collected. Left out, it is everything the enrollment still owes. */
  amount?: {
    amount: number;
    currency: string;
  };
  /** Your id for the payment. Sending the same one again records nothing new, so a retry is safe. */
  external_id?: string;
  note?: string;
  /** Whether the customer gets the receipt on WhatsApp. Left out, the business's own rule decides. */
  notify_customer?: boolean;
};

/** Why a request failed. */
export type Error = {
  /** A stable identifier for the error. Branch on this, never on `message`. */
  code: "auth.missing_key" | "auth.invalid_key" | "auth.revoked_key" | "auth.expired_key" | "auth.invalid_token" | "auth.insufficient_scope" | "location.required" | "location.not_found" | "location.forbidden" | "product.not_found" | "product.cannot_delete" | "product.stock_not_counted" | "product.stock_out_of_range" | "product_option.rejected" | "advanced_catalog.required" | "discount_code.rejected" | "order.undo_expired" | "order.cannot_reschedule" | "order.cannot_delay" | "order.not_found" | "booking.rejected" | "booking.cannot_cancel" | "booking.cannot_reschedule" | "booking.cannot_extend" | "booking.attendance_rejected" | "professional.not_found" | "block.not_found" | "block.rejected" | "assistant_knowledge.rejected" | "hours_change.not_found" | "dining.not_enabled" | "table_bill.not_found" | "table_bill.closed" | "table_bill.rejected" | "table_bill.order_rejected" | "table_bill.payment_rejected" | "table_bill.cannot_close" | "table_reservation.not_found" | "table_reservation.rejected" | "table_reservation.cannot_cancel" | "hours_change.rejected" | "bookings.not_enabled" | "service.not_found" | "class.not_found" | "enrollment.not_found" | "gift_card.not_found" | "gift_card.rejected" | "membership.not_found" | "enrollment.rejected" | "enrollment.cannot_cancel" | "classes.not_enabled" | "membership.rejected" | "membership.cannot_cancel" | "work_orders.not_enabled" | "work_order.not_found" | "work_order.rejected" | "work_order.stale" | "work_order.payment_rejected" | "work_order_item.not_found" | "work_order_stage.not_found" | "asset.not_found" | "asset.rejected" | "memberships.not_enabled" | "membership.cannot_pause" | "membership.cannot_resume" | "membership.cannot_renew" | "membership.schedule_rejected" | "membership.benefit_rejected" | "class.cannot_cancel" | "enrollment.cannot_move" | "enrollment.attendance_rejected" | "records.not_enabled" | "record_type.not_found" | "record_request.not_found" | "record_request.rejected" | "access.not_enabled" | "access_check.not_found" | "check_in.rejected" | "booking.not_found" | "order.cannot_move" | "order.changed" | "order.rejected" | "order.cannot_change" | "order.payment_rejected" | "payments.not_enabled" | "api_key.owner_missing" | "webhook.invalid_url" | "webhook_endpoint.not_found" | "webhook_endpoint.limit_reached" | "webhook_endpoint.disabled" | "webhook_delivery.not_found" | "webhook_delivery.already_delivered" | "webhook_delivery.in_progress" | "quote.not_found" | "payment.not_found" | "payment.rejected" | "booking.payment_rejected" | "enrollment.payment_rejected" | "live_charge.not_found" | "live_charge.rejected" | "refund.not_found" | "refund.rejected" | "dispute.not_found" | "membership.coupon_rejected" | "invoice.not_found" | "customer.not_found" | "customer.phone_taken" | "customer.document_taken" | "customer.identity_conflict" | "conversation.not_found" | "conversations.not_available" | "conversation.window_closed" | "conversation.held_by_other" | "conversation.send_failed" | "conversation.rejected" | "commerce.not_enabled" | "counter.not_enabled" | "cash_shift.not_found" | "option_answer.not_found" | "request.invalid" | "request.invalid_json" | "request.unsupported_media_type" | "request.too_large" | "request.invalid_cursor" | "request.not_found" | "request.method_not_allowed" | "idempotency.invalid_key" | "idempotency.key_reused" | "idempotency.in_progress" | "rate_limit.exceeded" | "server.error";
  /** What went wrong and how to fix it, for a developer. */
  message: string;
  /** Send this to support to have the request traced. */
  request_id: string;
  /** Each problem with the request, for `request.invalid`. */
  issues?: Array<{
    /** The parameter or field that is wrong. */
    path: string;
    message: string;
  }>;
};

/** Something that changed in the workspace. */
export type Event = {
  id: string;
  object: "event";
  type: "order.created" | "order.updated" | "order.overdue" | "order_intake.updated" | "product.created" | "product.updated" | "product.deleted" | "product.stock_changed" | "table_bill.opened" | "table_bill.updated" | "table_bill.closed" | "table_reservation.created" | "table_reservation.updated" | "booking.created" | "booking.updated" | "class_session.created" | "class_session.updated" | "enrollment.created" | "enrollment.updated" | "enrollment.waitlist_offered" | "membership.created" | "membership.updated" | "membership.payment_due" | "membership.payment_paid" | "membership.expired" | "membership.plan_change_requested" | "membership.renewal_requested" | "check_in.created" | "work_order.created" | "work_order.updated" | "asset.created" | "asset.updated" | "service.created" | "service.updated" | "professional.created" | "professional.updated" | "block.created" | "block.deleted" | "customer.created" | "customer.updated" | "record.completed" | "conversation.handoff_requested" | "conversation.resolved" | "message.received" | "survey.responded" | "payment.created" | "payment.paid" | "payment.failed" | "payment.expired" | "payment.canceled" | "payment.refunded" | "payment.review_required" | "payment.disputed" | "invoice.issued" | "credit_note.issued";
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** What the event is about as it is now, told apart by its `object`: an order, a location's order settings, a product, a booking, a service, a professional, a block, a class session, an enrollment, a membership, a check-in, a customer, a customer record, a conversation, a message, a survey response, a payment, an invoice, a work order, an asset, a table bill or a table reservation (a credit note is an invoice with `kind: credit_note`). Null when it no longer exists, except a removed block, which is sent as it was, and a deleted product, which is sent as its `id` with `deleted: true`. */
  data: Order | OrderSettings | Product | ProductDeleted | Booking | Service | Professional | Block | ClassSession | Enrollment | Membership | CheckIn | Customer | CustomerRecord | Conversation | Message | SurveyResponse | Payment | Invoice | WorkOrder | Asset | TableBill | TableReservation | null;
};

export type EventList = {
  object: "list";
  data: Array<Event>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type GiftCard = {
  id: string;
  object: "gift_card";
  location_id: string;
  /** What the holder types or shows when paying: send it as `discount_code` when quoting or creating an order, a booking or an enrollment. It pays up to its balance on top of the promotions, and what it does not use stays on it. */
  code: string;
  /** `pending` waits for its payment and works once it is paid; `used` has no balance left; `expired` passed `expires_at`; `canceled` was taken back by the business. */
  state: "pending" | "active" | "used" | "expired" | "canceled";
  /** What it was sold for. */
  value: Money;
  /** What is left to spend. */
  balance: Money;
  recipient_name: string | null;
  message: string | null;
  /** Who bought it. Null when that customer was deleted. */
  buyer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  } | null;
  /** The sale, as payments name it. */
  operation_reference: string | null;
  /** The card's page: its value, balance, code and QR, for whoever holds it. */
  url: string;
  expires_at: string | null;
  activated_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
};

export type GiftCardCreate = {
  /** Who buys it, who pays and who gets it on WhatsApp once paid: the customer's `id`, or `ext:` followed by your `external_id`. */
  customer_id: string;
  /** What it is worth, in the currency's minor unit. */
  amount: number;
  recipient_name?: string;
  /** Shown on the card's page. */
  message?: string;
  /** Months it lasts, counted from its payment. Left out, it never expires. */
  validity_months?: number;
  /** How it is paid. A way your system already collected (`cash`, `bank_transfer`, `card`, `other`) is written down as paid and the card works at once; with `online` or `online_transfer` Wonkka sends the customer the link and the card works once it is paid. */
  payment_method: "cash" | "bank_transfer" | "card" | "other" | "online" | "online_transfer";
};

export type GiftCardList = {
  object: "list";
  data: Array<GiftCard>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A week of hours the location, or one professional, keeps from one date until another, or for good, in place of the usual week (summer hours). On a date two of the same owner cover, the one that starts last holds. On the dates of one of the location's, professionals and units work only what it leaves open of their own hours. */
export type HoursChange = {
  id: string;
  object: "hours_change";
  location_id: string;
  /** Whose hours it changes: the location's or one professional's. */
  scope: "location" | "professional";
  professional: {
    id: string;
    name: string;
  } | null;
  /** The first day it holds, as `YYYY-MM-DD` in the location's time zone. */
  starts_on: string;
  ends_on: string | null;
  name: string | null;
  /** The week it keeps on those days, in place of the usual one. A day of the week with no stretch is closed. */
  hours: Array<{
    /** The day of the week, from 0 (Sunday) to 6 (Saturday). */
    day_of_week: number;
    /** When it opens, as `HH:MM` in the location's time zone. */
    start_time: string;
    /** When it closes, as `HH:MM` in the location's time zone. */
    end_time: string;
  }>;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type HoursChangeCreate = {
  /** This professional's hours, kept inside the location's usual week. Left out, the location's. */
  professional_id?: string;
  /** The first day it holds, as `YYYY-MM-DD`: today or later, in the location's time zone. */
  starts_on: string;
  ends_on?: string | null;
  /** A name for the team. */
  name?: string;
  /** The week it keeps on those days: at least one stretch, none overlapping another of its day. A day left out is closed. */
  hours: Array<{
    /** The day of the week, from 0 (Sunday) to 6 (Saturday). */
    day_of_week: number;
    /** When it opens, as `HH:MM` in the location's time zone. */
    start_time: string;
    /** When it closes, as `HH:MM` in the location's time zone. */
    end_time: string;
  }>;
};

export type HoursChangeDeleted = {
  id: string;
  object: "hours_change";
  deleted: true;
};

export type HoursChangeList = {
  object: "list";
  data: Array<HoursChange>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** An electronic invoice or credit note the business issued for a payment. */
export type Invoice = {
  id: string;
  object: "invoice";
  location_id: string;
  /** An `invoice` for a payment, or a `credit_note` that takes back an invoice or part of it. */
  kind: "invoice" | "credit_note";
  /** The voucher's letter, as the tax agency classes it. */
  letter: string | null;
  /** The sales point and the number, as the voucher prints. */
  number: string | null;
  /** The authorization code the tax agency gave it. */
  cae: string | null;
  /** The day the authorization code expires. */
  cae_expires_on: string | null;
  /** The day the voucher is dated. */
  issued_on: string | null;
  amount: Money;
  /** The payment it invoices. */
  payment_id: string | null;
  customer_id: string | null;
  /** For a credit note, the invoice it takes back. */
  credits_invoice_id: string | null;
  /** Whether it was issued in the tax agency's test environment, with no fiscal value. */
  test: boolean;
  /** The voucher's public page, as the customer opens it. */
  url: string;
  /** The voucher as a PDF. Anyone with the link can open it. */
  pdf_url: string;
  /** When the tax agency authorized it. */
  issued_at: string;
};

export type InvoiceList = {
  object: "list";
  data: Array<Invoice>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** Money the team asks for in front of the buyer, which a provider collects while they wait: a QR, a CVU or a card link. */
export type LiveCharge = {
  /** The charge's payment: the same `id` reads it in `GET /payments/{id}`. */
  id: string;
  object: "live_charge";
  location_id: string;
  /** `waiting` for the buyer to pay; `confirming`: the provider took the money and is confirming it; `paid`; `failed`, `expired` and `canceled` collected nothing; `review` waits for the team (a second payment, an answer that was lost). */
  status: "waiting" | "confirming" | "paid" | "failed" | "expired" | "canceled" | "review";
  way: "qr" | "cvu" | "card";
  amount: Money;
  /** What it charges for. */
  pays: {
    type: "order" | "booking" | "enrollment" | "membership" | "work_order" | "table_reservation";
    id: string;
  } | null;
  /** When the provider stops offering it. Null where it has no window. */
  expires_at: string | null;
  /** What the buyer pays with. Only the answer that starts the charge carries it (and its replay with the same `Idempotency-Key`): keep it to show it. Null when reading the charge again. */
  instrument: {
    /** `qr`: show `qr_payload` as a QR; `link`: a page to open, or to show as a QR; `cvu`: the business's CVU at Cresium. */
    kind: "qr" | "link" | "cvu";
    /** What the QR encodes, for `qr`. */
    qr_payload: string | null;
    /** The page, for `link`. */
    url: string | null;
    /** The CVU, for `cvu`. */
    account: string | null;
    /** The CVU's alias. */
    alias: string | null;
    /** Who the account belongs to: the business. */
    holder: string | null;
  } | null;
};

export type LiveChargeCreate = {
  /** The order: its `id`, or `ext:` followed by your `external_id` to ask payment for. */
  order_id?: string;
  /** The booking: its `id`, or `ext:` followed by your `external_id` to ask payment for. */
  booking_id?: string;
  /** The enrollment, by its `id` to ask payment for. */
  enrollment_id?: string;
  /** The work order, by its `id` to ask payment for. */
  work_order_id?: string;
  /** The membership whose waiting fee to charge, by its `id`. */
  membership_id?: string;
  /** How the buyer pays: `qr`, a Mercado Pago QR for the exact amount, which any wallet scans; `cvu`, a transfer to the business's CVU at Cresium; `card`, a Mercado Pago checkout the buyer opens. Only the ways the location has connected are taken. */
  way: "qr" | "cvu" | "card";
  /** What to charge now, when it is a part of what is owed. Left out, everything it still owes. */
  amount?: {
    amount: number;
    currency: string;
  };
};

/** A place the business sells or works from. */
export type Location = {
  id: string;
  object: "location";
  name: string;
  address: string | null;
  /** IANA time zone of the location. */
  timezone: string;
  /** Where the location is on the map. Null when the business did not pick its address from the map. */
  coordinates: {
    latitude: number;
    longitude: number;
  } | null;
  /** The ways a customer can pay ahead here, as a write takes them in `payment_method`. `online` is a Mercado Pago checkout, `online_transfer` a bank transfer Wonkka confirms by itself, `bank_transfer` a transfer the team confirms, and `cash` an order paid when it is picked up or delivered. Empty when nothing is paid ahead. */
  payment_methods: Array<"online" | "online_transfer" | "bank_transfer" | "cash">;
  /** How long a customer has to pay ahead for a booking, a class or an order before what was held for them is freed. Null when the location does not collect payments. */
  payment_window_minutes: number | null;
  /** What the location has switched on that the owner's plan includes. An endpoint of a module that is off here answers with its `*.not_enabled` error. */
  modules: Array<"reservations" | "rentals" | "classes" | "memberships" | "access" | "commerce" | "counter" | "dining" | "work_orders" | "records" | "payments" | "staff" | "resources" | "analytics" | "advanced_catalog" | "satisfaction_surveys" | "automatic_printing" | "electronic_invoicing">;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
};

export type LocationList = {
  object: "list";
  data: Array<Location>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type LoyaltyProgram = {
  id: string;
  object: "loyalty_program";
  location_id: string;
  name: string;
  /** `paused` keeps the rewards already earned but counts no new visits. Archived cards are not listed. */
  status: "active" | "paused";
  /** Visits that fill the card and earn its reward. */
  stamps_required: number;
  /** What a full card gives, as a personal code. */
  reward: {
    /** `free_item` gives `units` of what it covers free; `percentage` and `fixed` take a share or an amount off. */
    type: "free_item" | "percentage" | "fixed";
    units: number | null;
    percent: number | null;
    amount: Money | null;
  };
  customers_with_stamps: number;
  /** Rewards earned and not used yet. */
  rewards_available: number;
  rewards_redeemed: number;
};

export type LoyaltyProgramList = {
  object: "list";
  data: Array<LoyaltyProgram>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A customer's membership: the plan they pay and how it stands. */
export type Membership = {
  id: string;
  object: "membership";
  location_id: string;
  /** `active` has its fee paid or, once `current_period_end` passed, is still inside the plan's days to pay (`standing` reads `owing`); `past_due` owes a fee: its days to pay ran out, or the member joined with a first fee still to pay online; `paused` is on hold; `canceled` and `expired` ended. Only an `active` membership whose paid period has not ended opens the door: the days to pay are for paying, and let nobody in. */
  status: "active" | "past_due" | "paused" | "canceled" | "expired";
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  };
  /** The plan the member is on. Null when it was deleted. */
  plan: {
    id: string;
    name: string;
  } | null;
  /** `pack` is a pack bought once: it never renews, is not paused and ends when it expires or its benefits run out. A customer may hold several. */
  type: "recurring" | "pack";
  /** What the member pays each period. */
  price: Money;
  /** How often the plan is paid: every `count` `unit`s. */
  interval: {
    unit: "day" | "week" | "month" | "year";
    count: number;
  };
  /** A moment in UTC, in ISO 8601. */
  current_period_start: string;
  /** Until when what was paid lasts. */
  current_period_end: string;
  /** Where the member stands with their fee, as the panel shows it. `current`: paid, more than a week left. `expiring`: paid, ends within a week. `owing`: the period ended and its fee can still be paid on time. `expired`: past the days to pay. `pending`: joined with a first fee still to pay online. `inactive`: paused or ended. */
  standing: "current" | "expiring" | "owing" | "expired" | "pending" | "inactive";
  /** The end of the last day the next fee can be paid on time: `current_period_end` plus the plan's days to pay. */
  pay_until: string;
  /** The fee the member owes right now, without the late fee: a fee waiting to be paid, or the period after the one that ended. Zero when nothing is owed. */
  amount_due: Money;
  /** What paying `amount_due` today adds for being late, by the plan's `late_fees`. Zero when it is on time. */
  late_fee: Money;
  /** Where the customer pays the fee online, while a payment link is open. Null otherwise. */
  payment_url: string | null;
  /** The day of the month the plan is paid on. Null when the member pays on the day they joined. */
  billing_day: number | null;
  /** The member's latest check-in at the location. Null when they never came in. */
  last_visit_at: string | null;
  /** The member's automatic debit, when the business's Mercado Pago charges them every period. Null when they pay each fee from a reminder or by hand. A fee registered another way (`POST /memberships/{id}/renew`, or the team at the desk) ends the automatic debit too. */
  automatic_debit: {
    /** `active`: Mercado Pago charges every period by itself. `retrying`: the period's charge was refused and Mercado Pago tries again. `failed`: it ran out of tries, so that period went out as a payment link; the next one is charged as usual. */
    status: "active" | "retrying" | "failed";
    /** When Mercado Pago charges next. */
    next_charge_at: string | null;
  } | null;
  /** The class days and times the member keeps every week. Each paid period seats them in those classes, covered by the plan. */
  fixed_slots: Array<{
    /** The weekly schedule, from `GET /class-schedules`. */
    schedule_id: string;
    /** From 0 (Sunday) to 6 (Saturday). */
    weekday: number;
    start_time: string;
    service: {
      id: string;
      name: string;
    };
  }>;
  /** Classes of their fixed schedule the member missed and can still make up: the ones they skipped, and the ones the business closed or cancelled. */
  makeups: Array<{
    /** The class they missed: one they skipped, or one the business closed or cancelled. Send it as `makeup_of_class_session_id` when enrolling them in another. */
    class_session_id: string;
    service: {
      name: string;
    };
    /** A moment in UTC, in ISO 8601. */
    starts_at: string;
    /** They have to take another class before then. */
    makeup_until: string;
  }>;
  /** What the plan gives the member right now and how much of it was used: one entry per benefit, for the period or the week that is running. */
  benefits: Array<{
    name: string;
    kind: "service" | "access";
    service_id: string | null;
    /** Uses given for the stretch. Null is unlimited. */
    granted: number | null;
    used: number;
    /** A moment in UTC, in ISO 8601. */
    starts_at: string;
    /** A moment in UTC, in ISO 8601. */
    ends_at: string;
  }>;
  /** Since when it is on hold. While the status is still `active`, a pause booked for that moment: the end of the paid period, on a plan that pauses that way. Null when there is no pause. */
  paused_at: string | null;
  /** Why it was paused, in the words of whoever paused it. Null when none was given, and when there is no pause. */
  pause_reason: string | null;
  /** The day the member plans to be back, as `YYYY-MM-DD` in the location's time zone: Wonkka resumes the membership that day. When that day finds no paid time left to come back to, the membership stays paused and this goes back to null: renew it instead. Null when the pause has no end set. */
  resumes_on: string | null;
  canceled_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type MembershipBenefitAdjust = {
  /** Which benefit of the plan: one that covers a `service`, or its visits (`access`). */
  kind: "service" | "access";
  /** With `service`, the service the benefit covers. */
  service_id?: string;
  /** How many uses the member had in the week or period that is running, what Wonkka booked included. It cannot go under what Wonkka booked nor over what the plan gives. */
  used: number;
};

export type MembershipCancel = {
  /** Why it ends. Kept with the cancellation; the team reads it. */
  reason?: string;
};

/** A coupon the business created for its members' renewal fees. Not an order's discount code. */
export type MembershipCoupon = {
  id: string;
  object: "membership_coupon";
  code: string;
  name: string;
  description: string | null;
  discount: {
    kind: "percentage" | "fixed_amount";
    /** For `percentage`. */
    percentage: number | null;
    /** For `fixed_amount`, in the business's currency. Null when it has no amount in it. */
    amount_off: Money | null;
  };
  /** How many charges it discounts. Null for every one. */
  cycles: number | null;
  /** The last day it can be used, as `YYYY-MM-DD`. */
  expires_on: string | null;
  max_uses: number | null;
  uses: number;
  status: "active" | "expired" | "used_up" | "archived";
  created_at: string | null;
};

export type MembershipCouponList = {
  object: "list";
  data: Array<MembershipCoupon>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** What a coupon would do to a member's coming charges. */
export type MembershipCouponPreview = {
  object: "membership_coupon_preview";
  code: string;
  name: string;
  discount: {
    kind: "percentage" | "fixed_amount";
    /** For `percentage`. */
    percentage: number | null;
    /** For `fixed_amount`, in the business's currency. Null when it has no amount in it. */
    amount_off: Money | null;
  };
  cycles: number | null;
  /** Each charge before the coupon. */
  fee: Money;
  /** Each charge with it. */
  discounted_fee: Money;
  /** The first charge it would discount. */
  starts_at: string | null;
  /** The last one. Null when it lasts forever. */
  ends_at: string | null;
};

export type MembershipCouponPreviewRequest = {
  /** The coupon's code, as the business created it in Cobros. Case and spaces do not matter. */
  code: string;
};

export type MembershipCouponSet = {
  /** The coupon's code, as the business created it in Cobros. Null takes the coupon off. */
  code: string | null;
};

/** The coupon on a membership. */
export type MembershipCouponState = {
  object: "membership_coupon_state";
  membership_id: string;
  /** Whether the membership can take a coupon: one that ended cannot. */
  available: boolean;
  /** The fee before the coupon. */
  fee: Money | null;
  /** When the next fee is due: the first a new coupon discounts. */
  next_charge_at: string | null;
  /** The last fee the coupon discounts. Null while it lasts forever, and without a coupon. */
  ends_at: string | null;
  /** The coupon on it. Null when it has none. */
  coupon: {
    code: string;
    kind: "percentage" | "fixed_amount";
    /** For `percentage`. */
    percentage: number | null;
    /** For `fixed_amount`, in the business's currency. Null when it has no amount in it. */
    amount_off: Money | null;
    cycles_total: number | null;
    cycles_remaining: number | null;
  } | null;
};

export type MembershipCreate = {
  /** Who becomes a member: the customer's `id`, or `ext:` followed by your `external_id`. Create the customer first with `PUT /customers/{id}`. */
  customer_id: string;
  /** The plan, from `GET /membership-plans`. */
  plan_id: string;
  /** How the first period is paid. `cash`, `bank_transfer`, `card` and `other`: your system already collected it, and Wonkka writes the payment down and starts the membership as `active`. `online`: Wonkka sends the customer a payment link on WhatsApp, and the membership is `past_due` until they pay. `online_transfer` does the same with a transfer to the business's account at Cresium, which Wonkka confirms by itself. Where the location collects online with Mercado Pago and the plan renews by months or years, paying that first fee also starts the automatic debit: Mercado Pago charges each following period by itself. */
  payment_method: "cash" | "bank_transfer" | "card" | "other" | "online" | "online_transfer";
  /** The first day of the period paid, as `YYYY-MM-DD` in the location's time zone. Left out, today. The period lasts one interval of the plan, or runs to the plan's billing day when it has one. */
  starts_on?: string;
  /** The customer's document number, for a plan that asks for one (`requires_document`). Saved to the customer only when their profile has none. */
  document?: string;
  /** For a member who already pays the business, brought over from another system: the last day they paid for, as `YYYY-MM-DD` in the location's time zone. The membership starts `active` through that day, no payment is written down and the customer gets no message; renewals run from there. Not with `payment_method: online` or `online_transfer`, and `starts_on` is not read. */
  current_period_end?: string;
  /** The class days and times the member keeps, saved with the fee so they are seated at once. A time that filled up meanwhile leaves the schedule unsaved and the membership in: read `fixed_slots` and set it again with `PUT /memberships/{id}/schedule`. */
  schedule?: Array<{
    /** The weekly schedule, from `GET /class-schedules`. */
    schedule_id: string;
    /** One of the schedule's days, from 0 (Sunday) to 6 (Saturday). */
    weekday: number;
  }>;
};

export type MembershipList = {
  object: "list";
  data: Array<Membership>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type MembershipPause = {
  /** Why it is paused. Kept with the pause; the team reads it. */
  reason?: string;
  /** The day the member plans to be back, as `YYYY-MM-DD` in the location's time zone, after today. Wonkka resumes the membership that day. Left out, it stays paused until it is resumed. */
  resumes_on?: string;
};

/** A plan the business sells, and what it includes. */
export type MembershipPlan = {
  id: string;
  object: "membership_plan";
  location_id: string;
  name: string;
  /** Other names customers use for it; the WhatsApp assistant understands them and its search finds it by them. Up to 8, 40 characters each. */
  alternate_names: Array<string>;
  description: string | null;
  price: Money;
  /** How often the plan is paid: every `count` `unit`s. */
  interval: {
    unit: "day" | "week" | "month" | "year";
    count: number;
  };
  /** `recurring` renews every `interval`; `pack` is bought once, never renews and ends when `validity_days` pass or its benefits are used up. A customer may hold several packs. */
  type: "recurring" | "pack";
  /** Days a pack lasts from the day it is bought. Null for a pack with no expiry and for a recurring plan. */
  validity_days: number | null;
  /** Whether the business still offers it to new members. */
  active: boolean;
  /** Days a member has to pay after their period ends, before the membership turns `past_due`. They do not extend access: the door refuses from the moment the period ends. */
  payment_grace_days: number;
  /** The day of the month every member pays on. Null when each one pays on the day they joined. */
  billing_day: number | null;
  /** What a fee paid late adds, by days late. A later step replaces the one before it. Empty when the plan charges nothing for it. */
  late_fees: Array<{
    /** From this many days after the last day to pay. */
    from_days_late: number;
    kind: "percent" | "amount";
    /** With `percent`, the share of the fee added. */
    percent: number | null;
    /** With `amount`, what is added. */
    amount: Money | null;
  }>;
  /** Whether joining needs the customer's document: send `document` when creating the membership if their profile has none. */
  requires_document: boolean;
  /** The plan's rules for making up a class of a member's fixed schedule. Null when it leaves none. */
  makeups: {
    /** How long before a class the member has to say so. */
    notice_hours: number;
    /** Days from the class they have to take another. */
    valid_days: number;
    /** How many a period leaves. Null is no limit. */
    per_period: number | null;
  } | null;
  /** Prices the business already scheduled for the plan, soonest first. Empty when none is. */
  scheduled_prices: Array<{
    effective_on: string;
    price: Money;
  }>;
  benefits: Array<{
    name: string;
    /** `service` covers a class, an appointment, a rental or a product; `access` covers visits to the place. */
    kind: "service" | "access";
    service_id: string | null;
    /** Other services whose uses draw on the same quantity: the quantity is for all of them together. Empty when it is `service_id`'s alone. */
    shared_service_ids: Array<string>;
    /** How many uses it gives. Null is unlimited. */
    quantity: number | null;
    /** Whether the quantity is for each period paid or for each calendar week. */
    per: "period" | "week";
  }>;
};

export type MembershipPlanList = {
  object: "list";
  data: Array<MembershipPlan>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type MembershipRenew = {
  /** How the fee is paid. `cash`, `bank_transfer`, `card` and `other`: your system already collected it, and Wonkka writes the payment down and extends the membership. `online`: Wonkka sends the customer a payment link on WhatsApp, and the period is extended when they pay. `online_transfer` does the same with a transfer to the business's account at Cresium, which Wonkka confirms by itself. A membership on automatic debit is charged by Mercado Pago each period: renewing it here ends that debit, and an `online` fee paid on Mercado Pago starts a new one. */
  payment_method: "cash" | "bank_transfer" | "card" | "other" | "online" | "online_transfer";
  /** Whether this fee is let off the plan's late fee. Left out, a fee paid late adds it. */
  waive_late_fee?: boolean;
};

export type MembershipSchedule = {
  /** Every day and time the member keeps after this request. Empty drops them all. */
  slots: Array<{
    /** The weekly schedule, from `GET /class-schedules`. */
    schedule_id: string;
    /** One of the schedule's days, from 0 (Sunday) to 6 (Saturday). */
    weekday: number;
  }>;
};

/** One WhatsApp message of a conversation. */
export type Message = {
  id: string;
  object: "message";
  conversation_id: string;
  /** `inbound` came from the customer, `outbound` went to them. */
  direction: "inbound" | "outbound";
  /** Who wrote it. */
  sender: "customer" | "assistant" | "team";
  /** The person of the team who wrote it, when one did from the panel. */
  author: string | null;
  /** WhatsApp's kind of message: `text`, `image`, `audio`, `video`, `document`, `interactive`, `template`, `reaction` and others. */
  type: string;
  /** What it says, as the panel shows it: the text, a media file's caption, a reaction's emoji. Empty for media sent alone. */
  text: string;
  /** The file it carries. Null for a text. */
  media: {
    kind: "audio" | "document" | "image" | "video";
    mime_type: string | null;
    filename: string | null;
    /** The link the panel opens the file with. It answers a member of the team signed in to Wonkka, not an API key. */
    url: string;
  } | null;
  /** How far it got, as WhatsApp reports it: `received` for an inbound one; `accepted`, `sent`, `delivered`, `read` or `failed` for an outbound one. */
  status: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
};

export type MessageList = {
  object: "list";
  data: Array<Message>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type MessageSend = {
  /** What to tell the customer, as plain text. */
  text: string;
};

/** An amount of money. */
export type Money = {
  /** The amount in the currency's minor unit, as an integer: 140000 is 1,400.00. */
  amount: number;
  /** ISO 4217 currency code. */
  currency: string;
};

/** Whether an answer of a product option can be ordered now. */
export type OptionAnswerAvailability = {
  id: string;
  object: "option_answer";
  /** The option the answer belongs to. */
  option_id: string;
  label: string;
  available: boolean;
};

export type OptionAnswerAvailabilityList = {
  object: "list";
  data: Array<OptionAnswerAvailability>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type OptionAnswerAvailabilityRequest = {
  answers: Array<{
    /** The answer's `id`, as the product's `options` list it. */
    id: string;
    /** `false` marks it sold out: no order takes it, on WhatsApp, in the panel or here, until it is `true` again. */
    available: boolean;
  }>;
};

/** Products a customer ordered. */
export type Order = {
  id: string;
  object: "order";
  /** The order's number, as the business and the customer read it. */
  reference: string;
  /** Your own id for it, when your system created it through the API. */
  external_id: string | null;
  location_id: string;
  /** `pending_payment` waits for the customer to pay; `confirmed` is an order to prepare; `completed` was delivered; `canceled` and `expired` will not happen. */
  status: "pending_payment" | "confirmed" | "completed" | "canceled" | "expired";
  fulfillment: {
    /** How it reaches the customer; `dine_in` is eaten at a table of the location. */
    mode: "pickup" | "delivery" | "shipping" | "dine_in";
    /** Where the order is on its way to the customer. */
    status: "pending" | "accepted" | "preparing" | "ready" | "delivering" | "delivered" | "canceled";
    /** When the customer asked for it; null is as soon as possible. */
    scheduled_for: string | null;
    address: string | null;
    /** Where it goes on the map, when the customer shared their location on WhatsApp. Null when only an address was written. */
    coordinates: {
      latitude: number;
      longitude: number;
    } | null;
    /** Floor, apartment and what the courier needs to know. */
    notes: string | null;
    /** The window the delivery goes in, for a business that delivers at set times. Null for any other order. */
    delivery_window: {
      /** The delivery slot it was placed in. */
      slot_id: string;
      name: string;
      /** A moment in UTC, in ISO 8601. */
      starts_at: string;
      /** A moment in UTC, in ISO 8601. */
      ends_at: string;
    } | null;
  };
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  } | null;
  items: Array<{
    id: string;
    product_id: string | null;
    /** Your code for the product, as it is now. */
    external_id: string | null;
    /** The item whose answer added this product to the order. Null for a product the customer ordered. */
    parent_item_id: string | null;
    /** The product's name when the order was placed. */
    name: string;
    quantity: number;
    /** What a unit costs for the way the order is paid, before any discount. */
    list_unit_price: Money;
    unit_price: Money;
    /** What a promotion or the discount code took off the line. `total` already has it taken off. */
    discount: Money;
    total: Money;
    notes: string | null;
    /** What the line answered to the product's options. A product an answer added is an item of its own. */
    answers: Array<{
      /** The answer of the product's option. Null when the business deleted it since. */
      answer_id: string | null;
      /** What was asked, as it read when the order was placed. */
      question: string;
      /** What was answered, as it read then. */
      answer: string;
      /** How many units of the line took it. */
      quantity: number;
      /** What it added to each unit, already inside `unit_price`. */
      surcharge: Money;
    }>;
    /** What a bundle delivers: the products inside it, which carry no price of their own. Empty for any other product. */
    components: Array<{
      product_id: string;
      external_id: string | null;
      name: string;
      /** Units the whole line delivers of it. */
      quantity: number;
    }>;
  }>;
  subtotal: Money;
  discount: Money;
  /** The discount code the order was priced with. Null when none was used, or when promotions saved more: they never add up. */
  discount_code: string | null;
  /** The promotions behind `discount`. Empty when a code or nothing applied. */
  promotions: Array<{
    id: string | null;
    /** As the promotion read when the order was priced. */
    name: string;
    /** What it took off the order. */
    amount: Money;
  }>;
  delivery_fee: Money;
  total: Money;
  /** What the business collected and still keeps, online or by hand: everything collected less `refunded`. */
  paid: Money;
  /** What was given back to the customer, of what they had paid. */
  refunded: Money;
  /** What is still owed: `total` less everything collected, which is `paid` plus `refunded`, and never below 0. A refund does not reopen the debt: paid in full and then refunded in full, it reads `paid` 0, `refunded` the total and `balance` 0. */
  balance: Money;
  /** How the customer chose to pay. `cash` is paid when the order is picked up or delivered. */
  payment_method: "online" | "online_transfer" | "bank_transfer" | "cash" | null;
  notes: string | null;
  /** Where the order came from: WhatsApp, the panel (`dashboard`), the in-store counter, an import, this API or Wonkka itself. */
  source: "whatsapp" | "dashboard" | "counter" | "import" | "api" | "system";
  /** Where it is eaten, for a `dine_in` order. Null for any other. */
  dining: {
    /** The table it is taken to. Null until they sit down, and on a bill at no table. */
    table: {
      id: string;
      name: string;
    } | null;
    /** The table bill it is on. Null until they sit down. */
    bill_id: string | null;
    /** The table reservation it was ordered ahead for. */
    reservation_id: string | null;
  } | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
  confirmed_at: string | null;
  /** When the business took the order to prepare it. */
  accepted_at: string | null;
  /** When it was ready to be picked up or sent. */
  ready_at: string | null;
  /** When it was handed to the customer. */
  delivered_at: string | null;
  canceled_at: string | null;
  /** Why the business cancelled it, as the customer was told. Null for an order that is not cancelled, or that the customer cancelled. */
  cancellation_reason: string | null;
  completed_at: string | null;
};

export type OrderCancel = {
  /** Why it was cancelled. The customer is told this reason. */
  reason: string;
  /** Whether the customer is told on WhatsApp. Left out, they are. */
  notify_customer?: boolean;
};

/** What a change did to an order and to what it owes. */
export type OrderChange = {
  object: "order_change";
  /** `false` when the request left the order as it was: nothing was written and nobody was told. */
  changed: boolean;
  /** Whether its lines or its delivery fee were priced again. A new address or new notes alone change no price. */
  repriced: boolean;
  /** What the order added up to before the change. */
  previous_total: Money;
  total: Money;
  /** What was already collected for the order. */
  paid: Money;
  /** What is still owed after the change. A higher total leaves more owed; nothing is charged by this call. */
  outstanding: Money;
  /** What was collected over the new total. It is not refunded by this call: the team decides and refunds it from the panel. */
  overpaid: Money;
  /** What the change did to the order's payment request. `none`: no request was payable. `unchanged`: one is, and the total did not move. `replaced`: the request for the previous total was called off (its link no longer works) and the order was asked for again for the new total; the customer is sent the new link. `failed`: the previous request was called off and the change was saved, but the new link could not be created, so the order has no payment request: ask for it again or record the payment. */
  payment_request: "none" | "unchanged" | "replaced" | "failed";
  /** Where the customer pays the new request, when `payment_request` is `replaced` and it was asked for online. Null otherwise. */
  checkout_url: string | null;
  /** Whether the customer was told of the change on WhatsApp: a message with what the order has now, its total and, when it moved, where it goes. `false` when nothing changed, when `notify_customer` was `false`, when the business turned that message off, when the customer has no WhatsApp the business can write to or asked not to be written to, or when their last message to the business is more than 24 hours old. */
  customer_notified: boolean;
  order: Order;
};

export type OrderCreate = {
  /** Your own id for the order. Sending the same one again creates nothing new and answers with the order already placed, so a retry is safe. An id another kind of record holds, or a record outside the key's location, is refused with `request.invalid` on `external_id`; so is the same id sent for a different customer by a key without `orders:read`. */
  external_id?: string;
  /** Who orders: the customer's `id`, or `ext:` followed by your `external_id`. Create the customer first with `PUT /customers/{id}`. */
  customer_id: string;
  items: Array<{
    /** The product's `id`, or `ext:` followed by your `external_id`. */
    product_id: string;
    quantity: number;
    notes?: string;
    /** The answers to the product's `options`. An option left unanswered takes its default; a required one without a default must be answered. */
    answers?: Array<{
      /** The `id` of an answer of one of the product's `options`. */
      answer_id: string;
      /** How many units of the line take it. Left out, all of them. */
      quantity?: number;
    }>;
  }>;
  fulfillment?: {
    /** How it reaches the customer. Left out, the way the business uses by default. */
    mode?: "pickup" | "delivery" | "shipping";
    /** Where it goes; required for a delivery or a shipment. */
    address?: string;
    /** Floor, apartment and what the courier needs to know. */
    notes?: string;
    /** When the customer wants it, in UTC. Left out, as soon as possible. */
    scheduled_for?: string;
    /** The delivery zone the address is in, from `GET /delivery-options`. It can set the delivery fee. Only for a delivery. */
    delivery_zone_id?: string;
    /** The delivery slot the customer picked, from `GET /delivery-options`. Required for a delivery when the business delivers at set times; it takes the place of `scheduled_for`. */
    delivery_slot_id?: string;
    /** The day the slot is taken on, as `YYYY-MM-DD` in the location's time zone. Left out, today when the business only takes orders for the same day. */
    delivery_date?: string;
  };
  /** How the customer will pay, among the ways the business takes. Left out, the only way it takes; with several, one is required. */
  payment_method?: "online" | "online_transfer" | "bank_transfer" | "cash";
  discount_code?: string;
  notes?: string;
  /** Whether the customer is told on WhatsApp that the order was received. Left out, they are. An order that has to be paid ahead asks for its payment either way. */
  notify_customer?: boolean;
  /** For a point of sale the team operates: `true` takes the order as the team would at the counter, even while intake is paused or under the minimum. Left out, `false`: the order is the customer's own, and those two rules refuse it with `order.rejected`. Every other rule (prices, stock, opening hours, what is paid ahead) applies either way. */
  override_rules?: boolean;
};

export type OrderDelay = {
  /** How much later than it was promised. */
  minutes: number;
  /** Why it runs late. The customer is told this reason. */
  reason: string;
};

export type OrderList = {
  object: "list";
  data: Array<Order>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type OrderPayment = {
  /** How the customer paid. */
  method: "cash" | "bank_transfer" | "card" | "other";
  /** What was collected. Left out, it is everything the order still owes. */
  amount?: {
    amount: number;
    currency: string;
  };
  /** Your id for the payment. Sending the same one again records nothing new, so a retry is safe. */
  external_id?: string;
  note?: string;
  /** Whether the customer gets the receipt on WhatsApp. Left out, the business's own rule decides. */
  notify_customer?: boolean;
};

export type OrderProgress = {
  /** The step the order reached. Orders only move forward; `delivering` is for deliveries alone, and `pending` is only where an `undo` goes back to. */
  status: "pending" | "accepted" | "preparing" | "ready" | "delivering" | "delivered";
  /** `true` takes back the last move made by mistake: `status` is then the step the order was at before it. It only works for a moment, until the customer is told about the move, and tells them nothing. */
  undo?: boolean;
  /** Whether the customer is told on WhatsApp. Left out, they are. A move made without telling them cannot be taken back with `undo`. */
  notify_customer?: boolean;
};

/** What an order would cost, without placing it. */
export type OrderQuote = {
  object: "order_quote";
  location_id: string;
  fulfillment: {
    mode: "pickup" | "delivery" | "shipping" | "dine_in";
    /** When the order would be for; null is as soon as possible. */
    scheduled_for: string | null;
  };
  /** The lines the order would have. A product an answer adds is a line of its own, and a line whose units answer differently is split. */
  items: Array<{
    product_id: string;
    name: string;
    quantity: number;
    /** What a unit costs for the way the order is paid, before any discount. */
    list_unit_price: Money;
    unit_price: Money;
    /** What a promotion or the discount code takes off the line. */
    discount: Money;
    total: Money;
  }>;
  subtotal: Money;
  discount: Money;
  /** The discount code it is priced with, when it applies. */
  discount_code: string | null;
  /** A valid code that was sent and not used, because the promotions save the customer more. */
  discount_code_set_aside: string | null;
  promotions: Array<{
    id: string | null;
    name: string;
    amount: Money;
  }>;
  delivery_fee: Money;
  total: Money;
  /** The way of paying it is priced for. */
  payment_method: "online" | "online_transfer" | "bank_transfer" | "cash" | null;
  /** Whether the order has to be paid before it is prepared: it would be created as `pending_payment`. */
  payment_required: boolean;
  /** Why `POST /orders` would refuse this order as it was sent, though it has a price. Empty when it would be taken, and always empty when it was sent with `override_rules`. */
  blocked_by: Array<{
    /** `intake_paused`: the business is not taking orders now. `below_minimum`: what goes to an address adds up to less than the minimum. `off_menu`: something in it is only sold at other hours (`menu_hours` in the order settings). */
    reason: "intake_paused" | "below_minimum" | "off_menu";
    /** The reason as `order.rejected` would say it, in the workspace's language. */
    detail: string;
  }>;
  /** The delivery's terms, for an order that goes to an address. Null for a pickup. */
  delivery: {
    /** Whether the order reached free delivery. */
    free: boolean;
    /** From what amount of products it is free; null: never. */
    free_from: Money | null;
    /** What is still missing to reach free delivery. */
    missing_for_free: Money;
    /** What the products must add up to; null: no minimum. */
    minimum: Money | null;
    /** What is missing to that minimum; 0 when reached. Above 0 the order is not taken, by the assistant or by `POST /orders`, unless it is sent with `override_rules`. */
    short_of_minimum: Money;
  } | null;
};

export type OrderReschedule = {
  /** The new moment the customer gets it, in UTC, inside the location's opening hours. */
  scheduled_for: string;
  /** Whether the customer is told on WhatsApp. Left out, they are. */
  notify_customer?: boolean;
};

/** How a location takes orders. */
export type OrderSettings = {
  object: "order_settings";
  location_id: string;
  /** The ways an order reaches the customer here. */
  fulfillment_modes: Array<"pickup" | "delivery" | "shipping">;
  /** The one an order takes when it names none. */
  default_fulfillment_mode: "pickup" | "delivery" | "shipping";
  /** Whether orders are only taken for today; otherwise they can be scheduled for a later day. */
  same_day_only: boolean;
  /** What a delivery costs where a zone or a slot does not say otherwise. */
  delivery_fee: Money;
  /** What a delivery's products must add up to; null is no minimum. A zone may set its own. */
  minimum_order: Money | null;
  /** From what amount of products the delivery is free; null is never. */
  free_delivery_from: Money | null;
  /** The ways an order can be paid here. `cash` is paid when it is picked up or delivered, never for a shipment. */
  payment_methods: Array<"online" | "online_transfer" | "bank_transfer" | "cash">;
  /** Parts of the catalog only sold at some hours, on the location's clock. A product in several is sold during each; one in none, at any time. */
  menu_hours: Array<{
    name: string;
    /** The days it runs on in the location's week, 0 being Sunday. */
    weekdays: Array<number>;
    hours: {
      start_time: string;
      end_time: string;
    };
    product_ids: Array<string>;
    category_ids: Array<string>;
  }>;
  /** Whether orders are being taken right now. */
  intake: {
    /** Whether the business stopped taking orders for now. Meanwhile the assistant takes none and `POST /orders` answers `order.rejected`, unless the order is sent with `override_rules`. */
    paused: boolean;
    /** When the pause lifts by itself; null while not paused, or until someone resumes it. */
    paused_until: string | null;
  };
};

export type OrderUpdate = {
  /** The lines the order has from now on: every product it keeps, with its quantity and answers, and any it adds. A line left out is removed. Left out altogether, the order's lines stay as they are. */
  items?: Array<{
    /** The product's `id`, or `ext:` followed by your `external_id`. */
    product_id: string;
    quantity: number;
    notes?: string;
    /** The answers to the product's `options`. An option left unanswered takes its default; a required one without a default must be answered. */
    answers?: Array<{
      /** The `id` of an answer of one of the product's `options`. */
      answer_id: string;
      /** How many units of the line take it. Left out, all of them. */
      quantity?: number;
    }>;
  }>;
  fulfillment?: {
    /** Where it goes now, for a delivery or a shipment. On its own it changes no price. */
    address?: string;
    /** Floor, apartment and what the courier needs to know, for a delivery. `null` or an empty text clears them. */
    notes?: string | null;
    /** The delivery zone it goes to now, from `GET /delivery-options`: the delivery fee is ruled again for it, free delivery included. Left out, the order keeps the fee it was taken with. Only for a delivery that is not in a delivery slot. */
    delivery_zone_id?: string;
  };
  /** Whether the customer is told on WhatsApp. Left out, they are. The message only goes out while they can be written to freely, within 24 hours of their last message to the business: `customer_notified` says whether it did. */
  notify_customer?: boolean;
  /** For a point of sale the team operates: `true` lets the change leave a delivery under its minimum, as the team may. Left out, `false`: that is refused with `order.rejected`. */
  override_rules?: boolean;
};

/** Money asked of a customer, or collected from them. */
export type Payment = {
  id: string;
  object: "payment";
  location_id: string;
  /** `pending` waits for the customer to pay; `pending_review` waits for the team: a transfer the customer reported, or a charge to check with the provider (it came for another amount, or twice); `paid` was collected; `refund_processing` is being given back; `refunded` was given back in full; `disputed` is a charge the customer contested; `failed`, `canceled` and `expired` collected nothing. */
  status: "pending" | "pending_review" | "paid" | "refund_processing" | "refunded" | "disputed" | "failed" | "canceled" | "expired";
  /** How it was paid: for a payment the team recorded, and for a live charge the team took at the counter or in the panel (`card`, or `bank_transfer` for a QR or CVU transfer). Null for one the customer paid online from a link. */
  method: "cash" | "bank_transfer" | "card" | "other" | null;
  /** Who handled the money: `manual` was recorded by the team or by your system, `cresium`, `mercado_pago` and `stripe` collected it into the business's own account with them (a link the customer paid, or a live charge at the counter), and `other` is a provider the business used before. */
  provider: "manual" | "cresium" | "mercado_pago" | "stripe" | "other";
  /** What part it pays: a `deposit` to hold a booking, the `full` amount, a `recurring` fee of a membership, or an `adjustment` after a change. */
  kind: "deposit" | "full" | "recurring" | "adjustment";
  amount: Money;
  /** How much of it was given back to the customer. */
  refunded: Money;
  /** What reached the business after the provider's fee. Null until the provider settles it, and for a manual payment. */
  net: Money | null;
  /** What the provider kept. Null while `net` is. */
  fee: Money | null;
  /** When the provider said the money was settled. */
  settled_at: string | null;
  /** What the provider says of how the customer paid, once it has it. Null for a manual payment and while the provider has said nothing. */
  provider_details: {
    /** How the provider says it was paid, in its own words: a card, or the bank transfer of the country. */
    method_type: string | null;
    /** The card it was paid with. Null otherwise. */
    card: {
      brand: string | null;
      /** The last four digits, never more of the card. */
      last_four: string | null;
    } | null;
    /** How many installments the payer chose. */
    installments: number | null;
  } | null;
  /** What the payment left the business, as its provider tells it. Null for a manual payment and until the provider does. */
  settlement: {
    /** The currency the business is settled in. Every amount here is in it. */
    currency: string;
    /** What the payment was worth before the provider's fees. */
    gross: Money;
    /** What the provider kept. */
    fees: Money;
    /** What reaches the business. Null while the provider is still working it out. */
    net: Money | null;
    /** The net once refunds and chargebacks took theirs. */
    net_after_refunds: Money | null;
    /** The day the provider estimates the money can be withdrawn, as `YYYY-MM-DD`. */
    available_on: string | null;
  } | null;
  /** Wonkka's own reference for the payment, the one the provider's records carry. */
  reference: string;
  /** Your id for the payment, when your system recorded it. Use it to address the payment as `ext:<external_id>`. */
  external_id: string | null;
  /** What it pays for: an order, a booking, an enrollment, a membership, a work order or the deposit of a table reservation, by its `id`. Null for a payment asked for on its own. */
  pays: {
    type: "order" | "booking" | "enrollment" | "membership" | "work_order" | "table_reservation";
    id: string;
  } | null;
  customer_id: string | null;
  /** The invoice issued for it, when there is one. */
  invoice_id: string | null;
  /** Where the customer pays, while the payment is `pending` and was asked for online. Null otherwise, and for a transfer: see `transfer`. */
  checkout_url: string | null;
  /** How the customer pays a transfer to the business's CVU at Cresium, while the payment is `pending`: the alias and CVU to give them as they are. Null otherwise. */
  transfer: {
    alias: string | null;
    cvu: string;
    /** Who holds the CVU, as the customer's bank shows it before they send the money. */
    holder: string | null;
  } | null;
  /** Until when it can be paid. */
  expires_at: string | null;
  paid_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type PaymentConfirm = {
  /** How the money arrived. Left out, `bank_transfer`. */
  method?: "cash" | "bank_transfer" | "card" | "other";
  /** Your id for the payment, such as the bank's own. */
  external_id?: string;
  note?: string;
  /** Whether the customer gets the receipt on WhatsApp. Left out, the business's own rule decides. */
  notify_customer?: boolean;
};

export type PaymentList = {
  object: "list";
  data: Array<Payment>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type PaymentReject = {
  /** Why the transfer is not taken. The customer reads it. */
  reason: string;
};

export type PaymentRequest = {
  /** The order: its `id`, or `ext:` followed by your `external_id` to ask payment for. */
  order_id?: string;
  /** The booking: its `id`, or `ext:` followed by your `external_id` to ask payment for. */
  booking_id?: string;
  /** The enrollment, by its `id` to ask payment for. */
  enrollment_id?: string;
  /** The work order, by its `id` to ask payment for. */
  work_order_id?: string;
};

export type PaymentVoid = {
  /** Why it is annulled. The team reads it in the payment. */
  reason: string;
  /** Whether what it paid for goes back to waiting for payment (`true`) or stays confirmed (`false`). Left out, it stays confirmed. */
  reopen?: boolean;
};

/** Something the business sells. */
export type Product = {
  id: string;
  object: "product";
  location_id: string;
  /** Your own code for the product (its SKU). Unique in the location. Use it to address the product as `ext:<external_id>`. */
  external_id: string | null;
  name: string;
  /** Other names customers use for it; the WhatsApp assistant understands them and its search finds it by them. Up to 8, 40 characters each. */
  alternate_names: Array<string>;
  description: string | null;
  /** A public link to the product's photo, as customers get it on WhatsApp. It changes when the photo does. Null when it has none. */
  image_url: string | null;
  /** `item` is sold as is. `family` groups variants and is never sold itself. `bundle` is sold at its own price and delivers other products. */
  kind: "item" | "family" | "bundle";
  /** The family this product is a variant of, if any. */
  parent_id: string | null;
  /** What tells this variant apart inside its family. */
  variant_label: string | null;
  /** The list price. Null when the product has no price yet. */
  price: Money | null;
  /** Units on hand. Null when the product is not counted, or is sold by date. */
  stock: number | null;
  /** Units an order can still take: `stock` less what the orders being paid, prepared or already delivered hold. For a bundle, what its own count and its components' leave. Null when nothing limits it. */
  available: number | null;
  /** What the product costs paid a certain way, where that differs from `price`. Empty when it costs the same however it is paid. */
  payment_prices: Array<{
    payment_method: "online" | "online_transfer" | "bank_transfer" | "cash";
    price: Money;
  }>;
  /** The next list price the business scheduled, which an order for that day or later already pays. Null when none is scheduled. */
  scheduled_price: {
    price: Money;
    /** The day it holds from, as `YYYY-MM-DD` in the location's time zone. */
    effective_on: string;
  } | null;
  /** What one unit of a bundle delivers. Empty for any other product. */
  components: Array<{
    product_id: string;
    external_id: string | null;
    name: string;
    /** Units of it in one bundle. */
    quantity: number;
  }>;
  /** The catalog category it is listed under. */
  category: {
    id: string;
    name: string;
  } | null;
  /** Set while the business marked it as run out, whatever its `stock` says: `available` is 0 meanwhile. Null when it is not. One that comes back by itself sends no event. */
  sold_out: {
    /** When it comes back by itself. Null: once someone says it is back. */
    until: string | null;
  } | null;
  /** Whether customers can be offered the product. */
  active: boolean;
  /** Whether the business recommends it first. */
  featured: boolean;
  /** For food: who it suits, such as `gluten_free`, and the allergens it contains, such as `contains_milk`. Empty means the business has not said, never that it contains none. */
  food_labels: Array<"gluten_free" | "vegan" | "vegetarian" | "lactose_free" | "contains_gluten" | "contains_milk" | "contains_egg" | "contains_fish" | "contains_shellfish" | "contains_peanuts" | "contains_nuts" | "contains_soy" | "contains_sesame" | "contains_sulphites">;
  /** What the business asks about each unit ordered, such as its scent or whether the customer brings a container. Send the answers picked in the order's `items[].answers`. Empty when it asks nothing. */
  options: Array<ProductOption>;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type ProductAvailabilityList = {
  object: "list";
  data: Array<Product>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type ProductAvailabilityRequest = {
  products: Array<{
    /** The product's `id`, or `ext:` followed by your `external_id`. */
    product_id: string;
    /** `false` marks it sold out: nobody can order it, on WhatsApp, the digital menu, the counter or here. `true` puts it back. */
    available: boolean;
    /** For one sold out: `today` puts it back by itself the next morning, at 6 on the location's clock; `back` waits until it is made available again. Left out, `today`. */
    until?: "today" | "back";
  }>;
};

export type ProductDeleted = {
  id: string;
  object: "product";
  deleted: true;
};

export type ProductList = {
  object: "list";
  data: Array<Product>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** Something the business asks about a product when it is ordered. */
export type ProductOption = {
  id: string;
  /** Your own id for the option, when you gave it one with `PUT /products/{id}/options`. */
  external_id: string | null;
  /** The option's short name, as the business calls it. */
  name: string;
  /** What the customer is asked. */
  question: string;
  /** Whether an order must answer it. One with a default answer takes it when the order sends none. */
  required: boolean;
  /** How many answers a line may take. With 1, each unit takes one answer and the units of a line may answer differently. */
  max_choices: number;
  answers: Array<{
    /** Send it as `answer_id` when creating an order. */
    id: string;
    /** Your own id for the answer, unique in its option. */
    external_id: string | null;
    label: string;
    /** What it adds to the price of each unit that takes it. */
    surcharge: Money;
    /** A product of the catalog the answer adds to the order, one per unit that takes it, at that product's price. */
    adds_product_id: string | null;
    /** Taken when the order does not answer the option. */
    default: boolean;
    /** False while it ran out: an order cannot take it until the business turns it back on. */
    available: boolean;
    /** The section the answer is listed under, such as a family of flavors. */
    group: string | null;
  }>;
};

export type ProductOptionsSyncRequest = {
  /** Up to 20 options, by your ids. */
  options: Array<ProductOptionWrite>;
  /** Left out, nothing you did not name is touched. `true` makes the request the whole truth for what your system made: an option of the product you did not name stops being asked for it, and is deleted when it has an `external_id` and no other product or category uses it; an answer with an `external_id` that you did not name is deleted from the options you sent. Options and answers made in the panel, which have no `external_id`, are never deleted. */
  replace?: boolean;
};

export type ProductOptionWrite = {
  /** Your own id for the option, unique in the location. It decides which option is updated; a new one creates an option. */
  external_id: string;
  /** The option's short name, as the business calls it. Required for a new option. */
  name?: string;
  /** What the customer is asked. Required for a new option. */
  question?: string;
  /** Whether an order must answer it. True for a new option when left out. */
  required?: boolean;
  /** How many answers a line may take; 1 for a new option when left out. */
  max_choices?: number;
  /** How many answers this product takes, when it is not the option's `max_choices`: a 1/4 kg takes 3 flavors where the kilo takes 4. Only with several answers allowed. `null` goes back to the option's own; left out, it stays as it is. */
  product_max_choices?: number | null;
  /** The answers to add or update, by your ids. A new option needs at least one. */
  answers?: Array<{
    /** Your own id for the answer, unique in its option. It decides which answer is updated; a new one adds an answer. */
    external_id: string;
    /** Required for a new answer. */
    label?: string;
    /** What it adds to the price of each unit that takes it. Not together with `adds_product_id`. */
    surcharge?: {
      amount: number;
      /** Must be the workspace's currency. */
      currency: string;
    };
    /** A product sold as is that the answer adds to the order, one per unit that takes it: its `id`, or `ext:` followed by your `external_id`. `null` stops adding it. */
    adds_product_id?: string | null;
    /** Taken when the order does not answer the option. */
    default?: boolean;
    /** False while it ran out: kept, but no order can take it. Left out, a new answer is available and an existing one keeps what it had. */
    available?: boolean;
    /** The section the answer is listed under, such as a family of flavors. `null` takes it out of its section. */
    group?: string | null;
  }>;
};

export type ProductStockAdjustRequest = {
  /** Units that came in (positive) or went out (negative). The product's count moves by this much, whatever it is now. */
  delta: number;
  /** Why. `received`: stock came in. `sold_elsewhere`: units sold outside Wonkka, at a counter or another channel. `damaged`: broken, expired or lost. `count`: a recount found a difference. `correction`: anything else. */
  reason: "received" | "sold_elsewhere" | "damaged" | "correction" | "count";
  /** A line the team reads in the product's stock history. */
  note?: string;
  /** Your own id for the adjustment. Sending the same one again for the product moves nothing and answers with the product as it is, so a retry is safe. */
  external_id?: string;
};

/** What a sync changed. */
export type ProductSync = {
  object: "product_sync";
  /** Products that did not exist. */
  created: number;
  /** Products that were changed. */
  updated: number;
  /** Products left as they were; each result says why. */
  skipped: number;
  /** Images Wonkka is copying in the background. */
  images_queued: number;
  /** One per product sent, in the order they were sent. */
  results: Array<ProductSyncResult>;
};

export type ProductSyncRequest = {
  /** From 1 to 100 products. */
  products: Array<ProductWrite>;
};

export type ProductSyncResult = {
  external_id: string;
  /** The product's id in Wonkka; null when it was skipped. */
  id: string | null;
  status: "created" | "updated" | "skipped";
  /** Why it was skipped. `name_and_price_required`: the code is new and a product cannot be created without both (a family needs its name). `is_a_family`: the code belongs to a family, which groups variants and is not sold itself. `not_a_family`: it was sent as a family and the code belongs to a product. `advanced_catalog_required`: families, variants and bundles need the advanced catalog, which the workspace does not have. `parent_rejected`: no family has that `parent_external_id`, or another of its variants already has the label. `in_use`: it cannot be withdrawn while an answer of a product option adds it to orders. `components_rejected`: a bundle's `components` name a product that does not exist, a family, another bundle, a product sold by date or the bundle itself, or a product that is not a bundle yet was sent as one without them. `cannot_be_bundle`: the product is sold by date, or another bundle delivers it. `external_id_taken`: the code belongs to a service or a class of the location. */
  reason: "name_and_price_required" | "is_a_family" | "not_a_family" | "advanced_catalog_required" | "parent_rejected" | "in_use" | "components_rejected" | "cannot_be_bundle" | "external_id_taken" | null;
  /** True when a `stock` was sent for a product sold by date, whose stock lives in each date. */
  stock_ignored: boolean;
};

export type ProductWrite = {
  /** Your own code for the product. It decides which product is updated; a new code creates one. */
  external_id: string;
  /** Required to create a product. */
  name?: string;
  /** Other names customers use for it; the WhatsApp assistant understands them and its search finds it by them. Up to 8, 40 characters each. The list replaces the one stored, without repeats or the name itself; send it empty to clear them. Left out, they stay as they are. */
  alternate_names?: Array<string>;
  /** The list price, in the minor unit. Required to create a product. */
  price?: {
    amount: number;
    /** Must be the workspace's currency. */
    currency: string;
  };
  /** Created when the location has no category by that name. */
  category?: string;
  /** Units on hand; `null` stops counting. Left as it is when omitted, and for products sold by date. */
  stock?: number | null;
  description?: string;
  /** Whether the business recommends it first. */
  featured?: boolean;
  /** For food: who it suits and the allergens it contains. The list replaces the one it had; left out, it stays. A dish that is `gluten_free` cannot also be `contains_gluten`. Families take none: each variant has its own. */
  food_labels?: Array<"gluten_free" | "vegan" | "vegetarian" | "lactose_free" | "contains_gluten" | "contains_milk" | "contains_egg" | "contains_fish" | "contains_shellfish" | "contains_peanuts" | "contains_nuts" | "contains_soy" | "contains_sesame" | "contains_sulphites">;
  /** `false` withdraws the product: customers are no longer offered it, and its history stays. `true` brings it back. Withdrawing a family withdraws its variants. */
  active?: boolean;
  /** `family` creates or updates a family: a name that groups variants, with no price or stock of its own. `bundle` creates a bundle or turns a product into one: it is sold at its own price and delivers its `components`. Left out, a product sold as is, and a bundle stays a bundle. A product never becomes a family, nor a family a product. */
  kind?: "item" | "family" | "bundle";
  /** What one unit of a bundle delivers, only with `kind` set to `bundle`. The list replaces the one the bundle had; left out, a bundle keeps its components. Each one is a product sold as is, counted from its own stock: not a family, another bundle or a product sold by date. */
  components?: Array<{
    /** The product one bundle delivers: its `id`, or `ext:` followed by your `external_id`. It may come earlier in the same request. */
    product_id: string;
    /** Units of it in one bundle. */
    quantity: number;
  }>;
  /** The `external_id` of the family this product is a variant of; the family may come earlier in the same request. `null` takes it out of its family. Left as it is when omitted. */
  parent_external_id?: string | null;
  /** What tells this variant apart inside its family, unique in it. Only for a product with a family. */
  variant_label?: string | null;
  /** What the product costs paid a certain way. The list replaces the one the product had: send it empty to charge `price` however it is paid. */
  payment_prices?: Array<{
    payment_method: "online" | "online_transfer" | "bank_transfer" | "cash";
    price: {
      amount: number;
      /** Must be the workspace's currency. */
      currency: string;
    };
  }>;
  /** A public `http(s)` address of a JPEG or PNG. Wonkka copies it in the background. */
  image_url?: string;
};

/** Someone of the team who attends bookings. */
export type Professional = {
  id: string;
  object: "professional";
  location_id: string;
  name: string;
  /** Other names customers call this person by; the WhatsApp assistant understands them and its search finds the person by any of them. Up to 8, 40 characters each. */
  alternate_names: Array<string>;
  /** Their photo, when they have one. */
  avatar_url: string | null;
  /** `active` takes bookings; `inactive` is on leave and takes none for now; `archived` no longer works there. */
  status: "active" | "inactive" | "archived";
  /** The services this person attends. */
  service_ids: Array<string>;
  /** The hours they usually work each week, in the location's time zone: their own when they have any, else the location's. Their hours changes (`GET /hours-changes`) replace them on their dates, and on the dates of one of the location's they work only what it leaves open. `GET /services/{id}/availability` reads all of it. */
  working_hours: Array<{
    /** The day of the week, from 0 (Sunday) to 6 (Saturday). */
    day_of_week: number;
    /** When it opens, as `HH:MM` in the location's time zone. */
    start_time: string;
    /** When it closes, as `HH:MM` in the location's time zone. */
    end_time: string;
  }>;
};

export type ProfessionalList = {
  object: "list";
  data: Array<Professional>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A discount the business gives without a code. Each line takes the one promotion that saves the most; promotions never add up with each other or with a discount code. */
export type Promotion = {
  id: string;
  object: "promotion";
  location_id: string;
  name: string;
  /** `active` applies to orders; `inactive` is switched off. */
  status: "active" | "inactive";
  /** What it does to each unit it applies to. */
  discount: {
    /** `percentage` takes a share off each unit, `fixed` an amount off each unit, and `price` sets what each unit costs. */
    type: "percentage" | "fixed" | "price";
    /** The share taken off, for `percentage`: 10 is 10%. */
    percent: number | null;
    /** The amount off each unit for `fixed`, or the unit's price for `price`. */
    amount: Money | null;
  };
  /** Whether it applies to every product; otherwise only to `product_ids` and `category_ids`. */
  applies_to_all: boolean;
  product_ids: Array<string>;
  category_ids: Array<string>;
  /** Products inside what it targets that never take it; they still count toward its minimums. */
  excluded_product_ids: Array<string>;
  excluded_category_ids: Array<string>;
  /** Units of what it targets the order needs; 1 is any amount. */
  min_quantity: number;
  /** Units past which it stops; null is no limit. */
  max_quantity: number | null;
  /** What the products it targets must add up to; 0 is any amount. */
  min_subtotal: Money;
  /** The ways of paying it runs for. Empty is any. */
  payment_methods: Array<"online" | "online_transfer" | "bank_transfer" | "cash">;
  /** The days it runs on in the location's week, 0 being Sunday. */
  weekdays: Array<number>;
  /** The hours it runs at on those days, on the location's clock; null is all day. Hours that end at or before they start go on past midnight. */
  hours: {
    start_time: string;
    end_time: string;
  } | null;
  /** When it applies, no other promotion runs on the same order. */
  exclusive: boolean;
};

export type PromotionList = {
  object: "list";
  data: Array<Promotion>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** What the assistant quoted a customer before their order, kept as the PDF it sent. */
export type Quote = {
  id: string;
  object: "quote";
  /** What the quote is called, as its PDF prints it. */
  reference: string;
  location_id: string;
  /** Who it was quoted for. Null for someone who was not a customer of the business yet and never confirmed it. */
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  } | null;
  /** What the quote adds up to. Before delivery when it was sent ahead of the customer saying how they get their order. */
  total: Money;
  /** The order it became, once the customer confirmed it. Null until then. */
  order_id: string | null;
  /** The quote as a PDF, as the customer received it. A public link: anyone who has it opens it, without the API key. */
  pdf_url: string;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
};

export type QuoteList = {
  object: "list";
  data: Array<Quote>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A link a customer fills in a record from. */
export type RecordRequest = {
  id: string;
  object: "record_request";
  location_id: string;
  /** Whose it is. Their name and phone are read from `GET /customers/{id}`, with its own scope. */
  customer: {
    id: string;
    external_id: string | null;
  };
  /** Who it is about, when it is someone the customer books for, such as their son. Null: the customer themselves. */
  attendee_name: string | null;
  /** The record type. */
  type: {
    id: string;
    /** What the business calls it. Null when the type is `restricted`. */
    name: string | null;
    /** Whether only some of the team may read its records. Its name then stays out of the API. */
    restricted: boolean;
  };
  booking_id: string | null;
  /** `open` waits for the customer; `completed` was answered; `expired` ran past `expires_at`; `canceled` was called off. */
  status: "open" | "completed" | "expired" | "canceled";
  /** The page where the customer fills in and signs the record. Whoever has it can answer for them: give it to the customer alone. Null once it is not `open`. */
  url: string | null;
  /** With `send`: `queued` is on its way on WhatsApp; `not_sent` could not go (the customer has no WhatsApp here or opted out, or the business turned that message off), so give them the `url` yourself. Null when it was not asked to be sent. */
  delivery: "queued" | "not_sent" | null;
  /** A moment in UTC, in ISO 8601. */
  expires_at: string;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
};

export type RecordRequestCreate = {
  /** Who is asked: the customer's `id`, or `ext:` followed by your `external_id`. */
  customer_id: string;
  /** Which record, from `GET /record-types`: one whose `customer_fills` is true. */
  record_type_id: string;
  /** The customer's booking it is for, by its `id` or `ext:` and your `external_id`. The record then shows with that visit. When the booking is for someone else (`attendee_name`), the record asked for is theirs. */
  booking_id?: string;
  /** Whose record it is, when it is someone the customer books for and there is no booking to say so. Leave it out with `booking_id`. */
  attendee_name?: string;
  /** Whether Wonkka sends the link to the customer on WhatsApp. Left out or `false`, nothing is sent and `url` is yours to give them. */
  send?: boolean;
};

/** A kind of record the business keeps about its customers, with its rules. Its document and fields are not part of the API. */
export type RecordType = {
  id: string;
  object: "record_type";
  location_id: string;
  /** What the business calls it. Null when the type is `restricted`: the panel shows which one has this `id`. */
  name: string | null;
  /** Whether only some of the team may read its records (managers, or who wrote each one). Its name and its records stay out of the API; whether a customer has it does not. */
  restricted: boolean;
  /** `once`: one in force per customer, such as a medical clearance. `visit`: an entry per visit, which is never asked for and never expires. */
  frequency: "once" | "visit";
  /** Whether the customer fills it in from a link, which is what `POST /record-requests` gives. Otherwise only the team does, in the panel. */
  customer_fills: boolean;
  /** `never` expires; `months` after its date (`validity_months`); or on the `date` written on each record. */
  expiry: "never" | "months" | "date";
  /** How long it is valid, when `expiry` is `months`. */
  validity_months: number | null;
  /** Whether the customer is asked for a new one on WhatsApp before it expires. */
  reminds_expiry: boolean;
  /** What a booking does when the customer has none in force. `ask` sends them the link after booking. `require` refuses what the customer books on their own until it is complete, with the assistant or with `POST /bookings` (`booking.rejected`); the team still can, and so does `override_rules`. An enrollment made with `POST /enrollments` is the team's, and is not stopped. */
  booking_rule: "none" | "ask" | "require";
  /** The services `booking_rule` is about. Null: every service, or no rule. */
  booking_service_ids: Array<string> | null;
  /** `block`: the door does not let in who has none in force (`record_required` in an access check). */
  access_rule: "none" | "block";
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type RecordTypeList = {
  object: "list";
  data: Array<RecordType>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** Money of a payment that goes back to the customer. */
export type Refund = {
  id: string;
  object: "refund";
  payment_id: string;
  location_id: string;
  /** `pending` is on its way back to the customer; `completed` reached them; `failed` did not go through; `in_review` waits for the team: to check it with the provider. */
  status: "pending" | "completed" | "failed" | "in_review";
  amount: Money;
  /** Why the money goes back, as the team wrote it. */
  reason: string;
  requested_at: string | null;
  completed_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type RefundCreate = {
  /** How much goes back, in the payment's currency: a part of it. Left out, everything of the payment not given back yet. */
  amount?: {
    amount: number;
    currency: string;
  };
  /** Why the money goes back. The team reads it in the payment. */
  reason: string;
};

export type RefundList = {
  object: "list";
  data: Array<Refund>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type RentalExtend = {
  /** How many periods to add, of the kind it was booked by (its `stay_unit`), for a rental sold that way. Send this or `ends_at`. */
  added_units?: number;
  /** When it ends now, in ISO 8601: one of the ends `GET /bookings/{id}/extension` lists. The end the booking already has changes nothing, so sending this again is safe. */
  ends_at?: string;
  /** Whether the customer is told on WhatsApp. Left out, they are. */
  notify_customer?: boolean;
};

/** Until when a rental can be kept, and what that costs. */
export type RentalExtension = {
  object: "rental_extension";
  booking_id: string;
  /** When the rental ends now. */
  ends_at: string;
  /** Every end it can be kept until, soonest first; empty when its unit is taken right after. */
  options: Array<{
    /** When it would end: what `POST /bookings/{id}/extend` takes as `ends_at`. */
    ends_at: string;
    /** How many periods that adds; null for a rental by the hour. */
    added_units: number | null;
    /** What that adds to the booking's total. */
    price: Money;
  }>;
};

/** Another period a rental is sold by, at its own price. */
export type RentalRate = {
  /** What one period of this rate is. Neither the rental's own `unit` nor another rate's. */
  unit: "day" | "night" | "week" | "half_month" | "month";
  price: Money;
  /** The fewest periods it is rented for. */
  min_units: number;
  /** The most periods it is rented for; null: no limit of its own, up to 90 days or nights, 52 weeks, 24 half months or 12 months. */
  max_units: number | null;
};

export type RentalRateWrite = {
  /** What one period of this rate is. Neither the rental's own `unit` nor another rate's. */
  unit: "day" | "night" | "week" | "half_month" | "month";
  /** What one period of this rate costs, in the minor unit. */
  price: {
    amount: number;
    /** Must be the workspace's currency. */
    currency: string;
  };
  /** The fewest periods it is rented for. Left out, 1. */
  min_units?: number;
  /** The most periods it is rented for. Left out or null, no limit of its own: up to 90 days or nights, 52 weeks, 24 half months or 12 months. */
  max_units?: number | null;
};

/** How a rental sold by dates works. */
export type RentalTerms = {
  /** What one period is, and what the price is for: a `day` (a bike, a car), a `night` (a cabin), a `week`, a `half_month` of 15 days or a `month`, from a date to the same one of the next month (a parking space). */
  unit: "day" | "night" | "week" | "half_month" | "month";
  /** When it is handed over on its first day, as `HH:MM` in the location's time zone. */
  start_time: string;
  /** When it comes back, as `HH:MM`. No later than `start_time`, it ends on the date its last period is complete: one night, the next day; one month from the 5th, the 5th. Later than `start_time`, on the date before: one day comes back the same day. By the night it is never later. */
  end_time: string;
  /** The fewest periods it is rented for. */
  min_units: number;
  /** The most periods it is rented for; null: no limit of its own, up to 90 days or nights, 52 weeks, 24 half months or 12 months. */
  max_units: number | null;
  /** Whether it only starts and ends while the location is open. */
  within_hours: boolean;
  /** The other periods it is sold by, each at its own price; empty when it is sold only by its `unit`. */
  other_rates: Array<RentalRate>;
};

export type RentalTermsWrite = {
  /** What one period is, and what the price is for: a `day` (a bike, a car), a `night` (a cabin), a `week`, a `half_month` of 15 days or a `month`, from a date to the same one of the next month (a parking space). */
  unit: "day" | "night" | "week" | "half_month" | "month";
  /** When it is handed over on its first day, as `HH:MM` in the location's time zone. */
  start_time: string;
  /** When it comes back, as `HH:MM`. No later than `start_time`, it ends on the date its last period is complete: one night, the next day; one month from the 5th, the 5th. Later than `start_time`, on the date before: one day comes back the same day. By the night it is never later. */
  end_time: string;
  /** The fewest periods it is rented for. Left out, 1. */
  min_units?: number;
  /** The most periods it is rented for. Left out or null, no limit of its own: up to 90 days or nights, 52 weeks, 24 half months or 12 months. */
  max_units?: number | null;
  /** Whether it only starts and ends while the location is open. `false` for a place that takes guests on a day its desk is closed. Left out, `true`. */
  within_hours?: boolean;
  /** The other periods it is sold by, each at its own price: a bed by the night that is also rented by the week and by the month. They share its hours and its units. The list replaces the saved one, and an empty one removes them. Left out, the saved ones stay, except one with the `unit` you send as the rental's own. */
  other_rates?: Array<RentalRateWrite>;
};

/** Something customers book a time for. */
export type Service = {
  id: string;
  object: "service";
  location_id: string;
  /** Your own code for the service, when it has one. Unique in the location. Use it to address the service as `ext:<external_id>`. */
  external_id: string | null;
  /** An appointment with the business, or something it rents out. */
  kind: "appointment" | "rental";
  name: string;
  /** Other names customers use for it; the WhatsApp assistant understands them and its search finds it by them. Up to 8, 40 characters each. */
  alternate_names: Array<string>;
  /** Where it is given: `business`, the customer comes; `customer`, the business goes to the customer's address, which `createBooking` then asks for in `visit`. */
  place: "business" | "customer";
  /** Whether customers can book it now: false once it is switched off or left without a price. Lists return only bookable services; an event's data may carry one that is not. */
  bookable: boolean;
  description: string | null;
  /** The service's photo, when it has one. */
  image_url: string | null;
  category: {
    id: string;
    name: string;
  } | null;
  /** How long a booking of it lasts. 1440 for a rental by dates: `rental_terms` says how it is sold. */
  duration_minutes: number | null;
  /** Set when it is rented by dates: it is booked by dates (`rental_starts` of its availability, `stay_units` of a booking) and not by the hour. Null for an appointment or a rental by the hour. */
  rental_terms: RentalTerms | null;
  /** What it costs. With `rental_terms`, what one period of its `unit` costs; the ones in `other_rates` have their own price. */
  price: Money | null;
  /** The next list price the business scheduled, which a booking for that day or later already pays. Null when none is scheduled. */
  scheduled_price: {
    price: Money;
    /** The day it holds from, as `YYYY-MM-DD` in the location's time zone. */
    effective_on: string;
  } | null;
  /** What the business asks ahead to hold a time of this service. */
  prepayment: {
    /** What a booking must pay ahead: nothing, a deposit, or the full price. */
    requirement: "none" | "deposit" | "full";
    /** The deposit at the service's price, when `requirement` is `deposit`. */
    deposit: Money | null;
  };
  /** The ways a customer can pay ahead at this location: what `payment_method` takes when creating a booking. Empty when the location takes no payment ahead. */
  payment_methods: Array<"online" | "online_transfer" | "bank_transfer">;
  /** The service's cancellation policy. */
  cancellation: {
    /** How long before the start a customer may still cancel and get money back. 0: no deadline. */
    deadline_minutes: number;
    /** How much of what was paid goes back when they cancel in time, from 0 to 100. */
    refund_percent: number;
  };
  /** Whether a booking must say who attends it: send a `professional_id` when creating one. */
  requires_professional: boolean;
  /** Whether a booking takes one of the service's units. Send a `resource_id` to choose it; left out, the first free one is given. */
  requires_resource: boolean;
  /** The units of the service that can be booked (courts, rooms); empty when it has none. */
  resources: Array<{
    id: string;
    name: string;
  }>;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type ServiceList = {
  object: "list";
  data: Array<Service>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** What a sync changed. */
export type ServiceSync = {
  object: "service_sync";
  /** Services that did not exist. */
  created: number;
  /** Services that were changed. */
  updated: number;
  /** Services left as they were; each result says why. */
  skipped: number;
  /** One per service sent, in the order they were sent. */
  results: Array<ServiceSyncResult>;
};

export type ServiceSyncRequest = {
  /** From 1 to 50 services. */
  services: Array<ServiceWrite>;
};

export type ServiceSyncResult = {
  external_id: string;
  /** The service's id in Wonkka; null when it was skipped. */
  id: string | null;
  status: "created" | "updated" | "skipped";
  /** Why it was skipped. `name_duration_and_price_required`: the code is new and a service cannot be created without the three (a rental by dates needs no duration). `kind_cannot_change`: the `kind` sent is not the service's own. `external_id_taken`: something else of the location's catalog (a product, a class or a plan) already has that code. `rejected`: the business's own rules refused it; `detail` says why. */
  reason: "name_duration_and_price_required" | "kind_cannot_change" | "external_id_taken" | "rejected" | null;
  /** With `rejected`, why, in the workspace's language and as the panel says it. With `created` or `updated`, set only when the service was saved but could not be withdrawn or brought back: why `active` was left as it was. Null otherwise. */
  detail: string | null;
};

export type ServiceWrite = {
  /** Your own code for the service. It decides which service is updated; a new code creates one. */
  external_id: string;
  /** What a new service is: an appointment (the default) or something rented out, which one sent with `rental_terms` always is. A service never changes kind. */
  kind?: "appointment" | "rental";
  /** Required to create a service. */
  name?: string;
  /** Other names customers use for it; the WhatsApp assistant understands them and its search finds it by them. Up to 8, 40 characters each. The list replaces the one stored, without repeats or the name itself; send it empty to clear them. Left out, they stay as they are. */
  alternate_names?: Array<string>;
  description?: string;
  /** How long a booking of it lasts. Required to create a service. A rental by dates (`rental_terms`) does not need it. */
  duration_minutes?: number;
  /** The list price, in the minor unit. Required to create a service. With `rental_terms`, it is the price of one period of its `unit`; the ones in `other_rates` have their own. */
  price?: {
    amount: number;
    /** Must be the workspace's currency. */
    currency: string;
  };
  /** Set to rent it by dates instead of by the hour: a cabin, a car. The object replaces the terms the rental had, except `other_rates`, which stay when they are left out. `null` goes back to renting it by the hour and needs `duration_minutes`. Left out, nothing changes. Bookings already made stay as they are. */
  rental_terms?: RentalTermsWrite | null;
  /** `false` withdraws the service: it can no longer be booked, and its history stays. `true` brings it back. */
  active?: boolean;
  /** Whether a booking must say who attends it. The location needs at least one professional for it. */
  requires_professional?: boolean;
  /** What the business asks ahead to hold a time of this service. */
  prepayment?: {
    /** What a booking must pay ahead: nothing, a deposit, or the full price. Asking for money ahead needs a way to collect it online. */
    requirement: "none" | "deposit" | "full";
    /** The deposit, when `requirement` is `deposit`. */
    deposit?: {
      amount: number;
      /** Must be the workspace's currency. */
      currency: string;
    };
  };
};

/** One change of a product's count, said by difference. */
export type StockAdjustment = {
  id: string;
  object: "stock_adjustment";
  product_id: string;
  location_id: string;
  /** Your own id for the adjustment, when you sent one. */
  external_id: string | null;
  /** Units that came in (positive) or went out (negative). */
  delta: number;
  /** The product's count right after it. */
  stock: number;
  reason: "received" | "sold_elsewhere" | "damaged" | "correction" | "count";
  note: string | null;
  /** Who made it: an API key, or someone of the team from the panel. */
  source: "api" | "panel";
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
};

export type StockAdjustmentList = {
  object: "list";
  data: Array<StockAdjustment>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A customer's answer to a satisfaction survey. */
export type SurveyResponse = {
  id: string;
  object: "survey_response";
  location_id: string;
  /** `service` asks how a visit or an order went; `agent` asks whether chatting with the assistant helped. */
  kind: "service" | "agent";
  /** What the customer tapped: `great`, `good` or `poor` for a `service` survey; `helpful` or `unhelpful` for an `agent` one. */
  rating: "great" | "good" | "poor" | "helpful" | "unhelpful";
  /** What they wrote after rating, when they did. */
  comment: string | null;
  /** What the question named, as the customer read it. */
  subject: string | null;
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  } | null;
  /** What the survey asked about: one entry per visit or order it covered. Empty for an `agent` survey. */
  about: Array<{
    type: "booking" | "rental" | "class" | "order";
    /** The booking or rental it is about. */
    booking_id: string | null;
    /** The class enrollment it is about. */
    enrollment_id: string | null;
    /** The order it is about. */
    order_id: string | null;
    service: {
      id: string;
      name: string;
    } | null;
    professional: {
      id: string;
      name: string;
    } | null;
    /** When the visit ended or the order was delivered. */
    ended_at: string;
  }>;
  /** The conversation the customer answered in. */
  conversation_id: string | null;
  /** A moment in UTC, in ISO 8601. */
  asked_at: string;
  /** A moment in UTC, in ISO 8601. */
  responded_at: string;
};

export type SurveyResponseList = {
  object: "list";
  data: Array<SurveyResponse>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** When a group gets a table on a day. */
export type TableAvailability = {
  object: "table_availability";
  location_id: string;
  /** The day, as `YYYY-MM-DD` in the location's time zone. */
  date: string;
  guests: number;
  /** The time zone the location keeps its hours in. */
  timezone: string;
  /** The day's times. Empty when the location is closed. */
  times: Array<{
    /** A moment in UTC, in ISO 8601. */
    starts_at: string;
    /** The same, on the location's clock. */
    time: string;
    /** Whether a table for them is free and a customer may still reserve that time. */
    available: boolean;
  }>;
};

/** What the people at a table owe, from when they sit until they leave. */
export type TableBill = {
  id: string;
  object: "table_bill";
  location_id: string;
  /** `open` while people are at the table; `closed` once it was freed. */
  status: "open" | "closed";
  /** Where they sit. Null for a bill at no table, as one kept at the bar. */
  table: {
    id: string;
    name: string;
  } | null;
  /** Who it is for, when it was opened at no table. It stays once they sit down. */
  name: string | null;
  /** People at the table. Null until someone says. */
  guests: number | null;
  /** Of them, those who pay no cover charge, such as children. */
  exempt_guests: number;
  /** Who serves it, the first one first. */
  waiters: Array<{
    id: string;
    name: string;
  }>;
  /** The orders on it, oldest first, without the cancelled ones. Read one's items with `GET /orders/{id}`. */
  orders: Array<{
    id: string;
    reference: string;
    total: Money;
    balance: Money;
  }>;
  /** The discount code all its orders are priced with. */
  discount_code: string | null;
  /** What its orders add up to, cover charge included. */
  total: Money;
  /** What was collected of it, less what was given back. */
  paid: Money;
  /** What is still owed. */
  balance: Money;
  /** What was left as a tip. It is never part of `total`. */
  tips: Money;
  /** They asked for someone at the table, and for what. Null once attended. */
  call: {
    /** A moment in UTC, in ISO 8601. */
    requested_at: string;
    reason: string;
  } | null;
  /** When they asked for the bill. */
  bill_requested_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  opened_at: string;
  closed_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** When the bill itself last changed. Its orders and their payments keep their own. */
  updated_at: string;
};

export type TableBillCreate = {
  /** The table, from `GET /tables`. Leave it out and send `name` for a bill at no table. */
  table_id?: string;
  /** Who a bill at no table is for, as one kept at the bar. It has at least one letter. `moveTableBill` takes it to a table once they sit down. */
  name?: string;
  /** People at the table, whom the cover charge counts. */
  guests?: number;
  /** Of them, those who pay no cover charge. */
  exempt_guests?: number;
  /** Who serves it, from `waiters` of `GET /dining-settings`. */
  waiter_ids?: Array<string>;
};

export type TableBillList = {
  object: "list";
  data: Array<TableBill>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TableBillMove = {
  /** Where they sit now. A table with an open bill of its own joins it. */
  table_id: string;
};

export type TableBillOrder = {
  /** Your own id for the order. Sending the same one again places nothing new and answers with the order already placed, so a retry is safe. */
  external_id?: string;
  /** Who orders: the customer's `id`, or `ext:` followed by your `external_id`. Left out, nobody in particular. */
  customer_id?: string;
  items: Array<{
    /** The product's `id`, or `ext:` followed by your `external_id`. */
    product_id: string;
    quantity: number;
    notes?: string;
    /** The answers to the product's `options`. An option left unanswered takes its default; a required one without a default must be answered. */
    answers?: Array<{
      /** The `id` of an answer of one of the product's `options`. */
      answer_id: string;
      /** How many units of the line take it. Left out, all of them. */
      quantity?: number;
    }>;
  }>;
  /** For the kitchen, about the whole order. */
  notes?: string;
};

export type TableBillPayment = {
  /** How it was paid. */
  method: "cash" | "bank_transfer" | "card" | "other";
  /** What was collected, without the tip. Left out, it is everything the bill still owes. It pays the oldest orders first. */
  amount?: {
    amount: number;
    currency: string;
  };
  /** What they left on top, kept apart from the sale. */
  tip?: {
    amount: {
      amount: number;
      currency: string;
    };
    /** How the tip was left. Left out, like the payment. */
    method?: "cash" | "bank_transfer" | "card" | "other";
    /** Whose it is, shared in equal parts. Left out, of who serves the table; with nobody serving, the whole team's. */
    waiter_ids?: Array<string>;
  };
  /** `true` frees the table once nothing is owed. Left out, it stays open. */
  close?: boolean;
  /** Your id for the payment. Sending the same one again records nothing new, so a retry is safe. */
  external_id?: string;
  note?: string;
};

export type TableBillUpdate = {
  /** People at the table now. Their cover charges are added to the bill or taken off it. */
  guests?: number;
  /** Of them, those who pay no cover charge. */
  exempt_guests?: number;
  /** Who serves it from now on, all of them. */
  waiter_ids?: Array<string>;
  /** `true` tells the team the table asked for the bill; `false` that somebody took it. */
  bill_requested?: boolean;
  /** Somebody went to the table that was calling. */
  call_answered?: true;
};

/** A table kept for a customer. */
export type TableReservation = {
  id: string;
  object: "table_reservation";
  /** Its number, as the business and the customer read it. */
  reference: string;
  /** Your own id for it, when your system made it. Use it to address the reservation as `ext:<external_id>`. */
  external_id: string | null;
  location_id: string;
  /** `awaiting_deposit` waits for the customer to pay to keep the table, until `expires_at`; `confirmed` keeps it; `seated` arrived; `no_show` did not come; `canceled` will not happen. */
  status: "awaiting_deposit" | "confirmed" | "seated" | "no_show" | "canceled";
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  };
  guests: number;
  /** A moment in UTC, in ISO 8601. */
  starts_at: string;
  /** Until when the table is kept for them. */
  ends_at: string;
  /** The table the team gave them. Null: any that is free when they come. */
  table: {
    id: string;
    name: string;
  } | null;
  /** The part of the room they asked for. Null: any. */
  area: {
    id: string;
    name: string;
  } | null;
  notes: string | null;
  /** What they pay to keep the table, taken off their bill. Null when nothing was asked. */
  deposit: {
    total: Money;
    /** What the business collected and still keeps, online or by hand: everything collected less `refunded`. */
    paid: Money;
    /** What was given back to the customer, of what they had paid. */
    refunded: Money;
    /** What is still owed: `total` less everything collected, which is `paid` plus `refunded`, and never below 0. A refund does not reopen the debt: paid in full and then refunded in full, it reads `paid` 0, `refunded` the total and `balance` 0. */
    balance: Money;
  } | null;
  /** The table bill opened when they sat down. */
  bill_id: string | null;
  /** Where it came from: WhatsApp, the panel (`dashboard`) or this API, mostly. */
  source: "whatsapp" | "dashboard" | "counter" | "import" | "api" | "system";
  /** Until when the deposit can be paid. */
  expires_at: string | null;
  seated_at: string | null;
  no_show_at: string | null;
  canceled_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
};

export type TableReservationCancel = {
  /** Whether the customer is told on WhatsApp. Left out, they are. */
  notify_customer?: boolean;
};

export type TableReservationCreate = {
  /** Your own id for the reservation. Sending the same one again makes nothing new and answers with the one already made, so a retry is safe. */
  external_id?: string;
  /** Who it is for: the customer's `id`, or `ext:` followed by your `external_id`. Create the customer first with `PUT /customers/{id}`. */
  customer_id: string;
  /** When they come, in ISO 8601: one of the times of `GET /table-availability`. */
  starts_at: string;
  guests: number;
  /** A table for them, from `GET /tables`. Left out, any that is free when they come. */
  table_id?: string;
  /** The part of the room they asked for, from `areas` of `GET /dining-settings`. Left out, any. */
  area_id?: string;
  /** What they asked for. */
  notes?: string;
  /** Whether the customer is told on WhatsApp. Left out, they are. */
  notify_customer?: boolean;
  /** For a system the team operates: `true` reserves as the team can, over a full room, outside the hours and past what customers may reserve on their own. Left out, `false`. */
  override_rules?: boolean;
};

export type TableReservationList = {
  object: "list";
  data: Array<TableReservation>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TableReservationSeat = {
  /** The table they sit at. */
  table_id: string;
  /** `true` sits them at a table that is taken, on its bill. Left out, a taken table is refused. */
  join?: boolean;
};

export type TableReservationUpdate = {
  /** When they come now, in ISO 8601. */
  starts_at?: string;
  guests?: number;
  /** Another table for them; `null` leaves it for when they come. */
  table_id?: string | null;
  /** Another part of the room; `null` is any. */
  area_id?: string | null;
  /** What they asked for; `null` clears it. */
  notes?: string | null;
  /** Whether a customer whose time changed is told on WhatsApp. Left out, they are. */
  notify_customer?: boolean;
  /** For a system the team operates: `true` reserves as the team can, over a full room, outside the hours and past what customers may reserve on their own. Left out, `false`. */
  override_rules?: boolean;
};

/** One event on its way to one of your endpoints. */
export type WebhookDelivery = {
  id: string;
  object: "webhook_delivery";
  /** The event it carries. Read it whole from the events feed by its `id`. */
  event: {
    id: string;
    type: string;
  };
  /** `delivered` once your endpoint answered with a 2xx; `pending` while it waits for its first try or for the next one after a failure; `failed` when every try failed and Wonkka gave up. */
  status: "pending" | "delivered" | "failed";
  /** How many times it was sent, the ones you asked for included. Wonkka tries at once and then, while the endpoint does not answer 2xx, after 1, 5 and 30 minutes and 2, 6 and 24 hours; a try you ask for uses none of those up. */
  attempts: number;
  /** The HTTP status your endpoint answered the last try with. Null before the first try and when it could not be reached. */
  response_status: number | null;
  /** Why the last try failed: `timeout` (no answer in 10 seconds), `unreachable`, `http_<status>`, `endpoint_disabled` or `event_gone` (there was nothing left to send). Null when it has not failed. */
  error: string | null;
  /** When it is tried next. Null once it was delivered or given up. */
  next_attempt_at: string | null;
  delivered_at: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
};

export type WebhookDeliveryList = {
  object: "list";
  data: Array<WebhookDelivery>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A URL of yours that Wonkka sends the workspace's events to. An endpoint made through the API is switched off when the key or connection that made it is revoked. */
export type WebhookEndpoint = {
  id: string;
  object: "webhook_endpoint";
  name: string;
  url: string;
  /** The event types it hears about. Empty, for an endpoint made in the panel, is every event except `message.received` and `record.completed`. */
  events: Array<"order.created" | "order.updated" | "order.overdue" | "order_intake.updated" | "product.created" | "product.updated" | "product.deleted" | "product.stock_changed" | "table_bill.opened" | "table_bill.updated" | "table_bill.closed" | "table_reservation.created" | "table_reservation.updated" | "booking.created" | "booking.updated" | "class_session.created" | "class_session.updated" | "enrollment.created" | "enrollment.updated" | "enrollment.waitlist_offered" | "membership.created" | "membership.updated" | "membership.payment_due" | "membership.payment_paid" | "membership.expired" | "membership.plan_change_requested" | "membership.renewal_requested" | "check_in.created" | "work_order.created" | "work_order.updated" | "asset.created" | "asset.updated" | "service.created" | "service.updated" | "professional.created" | "professional.updated" | "block.created" | "block.deleted" | "customer.created" | "customer.updated" | "record.completed" | "conversation.handoff_requested" | "conversation.resolved" | "message.received" | "survey.responded" | "payment.created" | "payment.paid" | "payment.failed" | "payment.expired" | "payment.canceled" | "payment.refunded" | "payment.review_required" | "payment.disputed" | "invoice.issued" | "credit_note.issued">;
  /** The location it is held to when a key held to one location made it: it then hears only that location's events and workspace-level ones. Null: every location. */
  location_id: string | null;
  /** `active` receives events; `failing` did not answer the last ones and is still tried; `disabled` receives nothing, switched off by you or after failing for days. */
  status: "active" | "failing" | "disabled";
  last_delivered_at: string | null;
  failing_since: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
};

export type WebhookEndpointCreate = {
  /** What you call it. */
  name: string;
  /** A public `https` address of yours. */
  url: string;
  /** The event types it hears about. The key must be able to read each one: an event needs the read scope of what it is about, and naming one the key cannot read answers `auth.insufficient_scope`. Empty is every event the key may read, written out in the answer's `events`, except `message.received` and `record.completed`, which have to be named. */
  events?: Array<"order.created" | "order.updated" | "order.overdue" | "order_intake.updated" | "product.created" | "product.updated" | "product.deleted" | "product.stock_changed" | "table_bill.opened" | "table_bill.updated" | "table_bill.closed" | "table_reservation.created" | "table_reservation.updated" | "booking.created" | "booking.updated" | "class_session.created" | "class_session.updated" | "enrollment.created" | "enrollment.updated" | "enrollment.waitlist_offered" | "membership.created" | "membership.updated" | "membership.payment_due" | "membership.payment_paid" | "membership.expired" | "membership.plan_change_requested" | "membership.renewal_requested" | "check_in.created" | "work_order.created" | "work_order.updated" | "asset.created" | "asset.updated" | "service.created" | "service.updated" | "professional.created" | "professional.updated" | "block.created" | "block.deleted" | "customer.created" | "customer.updated" | "record.completed" | "conversation.handoff_requested" | "conversation.resolved" | "message.received" | "survey.responded" | "payment.created" | "payment.paid" | "payment.failed" | "payment.expired" | "payment.canceled" | "payment.refunded" | "payment.review_required" | "payment.disputed" | "invoice.issued" | "credit_note.issued">;
};

/** A new webhook endpoint, with its signing secret. */
export type WebhookEndpointCreated = {
  id: string;
  object: "webhook_endpoint";
  name: string;
  url: string;
  /** The event types it hears about. Empty, for an endpoint made in the panel, is every event except `message.received` and `record.completed`. */
  events: Array<"order.created" | "order.updated" | "order.overdue" | "order_intake.updated" | "product.created" | "product.updated" | "product.deleted" | "product.stock_changed" | "table_bill.opened" | "table_bill.updated" | "table_bill.closed" | "table_reservation.created" | "table_reservation.updated" | "booking.created" | "booking.updated" | "class_session.created" | "class_session.updated" | "enrollment.created" | "enrollment.updated" | "enrollment.waitlist_offered" | "membership.created" | "membership.updated" | "membership.payment_due" | "membership.payment_paid" | "membership.expired" | "membership.plan_change_requested" | "membership.renewal_requested" | "check_in.created" | "work_order.created" | "work_order.updated" | "asset.created" | "asset.updated" | "service.created" | "service.updated" | "professional.created" | "professional.updated" | "block.created" | "block.deleted" | "customer.created" | "customer.updated" | "record.completed" | "conversation.handoff_requested" | "conversation.resolved" | "message.received" | "survey.responded" | "payment.created" | "payment.paid" | "payment.failed" | "payment.expired" | "payment.canceled" | "payment.refunded" | "payment.review_required" | "payment.disputed" | "invoice.issued" | "credit_note.issued">;
  /** The location it is held to when a key held to one location made it: it then hears only that location's events and workspace-level ones. Null: every location. */
  location_id: string | null;
  /** `active` receives events; `failing` did not answer the last ones and is still tried; `disabled` receives nothing, switched off by you or after failing for days. */
  status: "active" | "failing" | "disabled";
  last_delivered_at: string | null;
  failing_since: string | null;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** What signs every event sent to the endpoint. It is shown this once: keep it to check each signature. */
  secret: string;
};

export type WebhookEndpointDeleted = {
  id: string;
  object: "webhook_endpoint";
  deleted: true;
};

export type WebhookEndpointList = {
  object: "list";
  data: Array<WebhookEndpoint>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type WebhookEndpointUpdate = {
  /** `false` switches it off; `true` switches it back on with a clean record. */
  enabled?: boolean;
  /** The event types it hears about. The key must be able to read each one: an event needs the read scope of what it is about, and naming one the key cannot read answers `auth.insufficient_scope`. Empty is every event the key may read, written out in the answer's `events`, except `message.received` and `record.completed`, which have to be named. */
  events?: Array<"order.created" | "order.updated" | "order.overdue" | "order_intake.updated" | "product.created" | "product.updated" | "product.deleted" | "product.stock_changed" | "table_bill.opened" | "table_bill.updated" | "table_bill.closed" | "table_reservation.created" | "table_reservation.updated" | "booking.created" | "booking.updated" | "class_session.created" | "class_session.updated" | "enrollment.created" | "enrollment.updated" | "enrollment.waitlist_offered" | "membership.created" | "membership.updated" | "membership.payment_due" | "membership.payment_paid" | "membership.expired" | "membership.plan_change_requested" | "membership.renewal_requested" | "check_in.created" | "work_order.created" | "work_order.updated" | "asset.created" | "asset.updated" | "service.created" | "service.updated" | "professional.created" | "professional.updated" | "block.created" | "block.deleted" | "customer.created" | "customer.updated" | "record.completed" | "conversation.handoff_requested" | "conversation.resolved" | "message.received" | "survey.responded" | "payment.created" | "payment.paid" | "payment.failed" | "payment.expired" | "payment.canceled" | "payment.refunded" | "payment.review_required" | "payment.disputed" | "invoice.issued" | "credit_note.issued">;
};

/** How an endpoint answered a test event. */
export type WebhookTest = {
  object: "webhook_test";
  /** Whether your endpoint answered with a 2xx. */
  delivered: boolean;
  /** The HTTP status your endpoint answered. Null when it could not be reached in time. */
  status: number | null;
};

/** What the business does to a customer's asset, from drop-off to pick-up: its stage on the board, its parts and labour, the customer's answers to its quote and what is paid. */
export type WorkOrder = {
  id: string;
  object: "work_order";
  reference: string;
  location_id: string;
  /** `open` until it enters a `delivered` or `canceled` stage. */
  status: "open" | "delivered" | "canceled";
  /** The board column it is in. */
  stage: {
    id: string;
    name: string;
    kind: "requested" | "received" | "diagnosis" | "quote" | "in_progress" | "waiting" | "ready" | "delivered" | "canceled";
  };
  /** Goes up by one on every stage move. Send it to `POST /work-orders/{id}/move` so a move never overwrites a newer one. */
  revision: number;
  customer: {
    id: string;
    external_id: string | null;
    name: string | null;
    phone: string | null;
  };
  asset: {
    id: string;
    title: string;
    kind: string;
  };
  /** The booking it came with: the drop-off, or the visit to the customer. */
  booking_id: string | null;
  /** The asset's reading at this visit. */
  reading: number | null;
  /** What the customer said is wrong. */
  problem: string | null;
  diagnosis: string | null;
  /** When the business promised it would be ready. */
  promised_at: string | null;
  /** Where its quote stands. */
  quote: {
    /** `draft` before a quote is sent; then `sent`, `partial` while some items wait for an answer, and `answered`. */
    status: "draft" | "sent" | "partial" | "answered";
    /** How many quotes were sent. 0 before the first. */
    revision: number;
    sent_at: string | null;
    answered_at: string | null;
  };
  items: Array<WorkOrderItem>;
  /** Its money. It is collected and invoiced like an order: its payments name it in `pays`. */
  totals: {
    /** What the customer approved: what is charged. */
    approved: Money;
    pending: Money;
    declined: Money;
    paid: Money;
    /** What is left to pay of `approved`. */
    balance: Money;
  };
  operation_id: string;
  /** A moment in UTC, in ISO 8601. */
  created_at: string;
  /** A moment in UTC, in ISO 8601. */
  updated_at: string;
  /** A moment in UTC, in ISO 8601. */
  stage_changed_at: string;
  delivered_at: string | null;
  canceled_at: string | null;
};

/** Send `asset_id` or `asset`, one of them. */
export type WorkOrderCreate = {
  /** The location it is for. Required only when the workspace has several locations and the API key is not limited to one. */
  location_id?: string;
  /** Who brought it: the customer's `id`, or `ext:` followed by your `external_id`. */
  customer_id: string;
  /** One of the customer's assets. Send it or `asset`. */
  asset_id?: string;
  /** An asset the customer brings for the first time: it is created with the work order. */
  asset?: {
    kind_id: string;
    /** Its values, by the `id` of each field of its kind. Fields the kind does not have are left out. */
    values: {};
    notes?: string | null;
  };
  problem?: string | null;
  reading?: number | null;
  promised_at?: string | null;
  /** The drop-off booking it comes from. */
  booking_id?: string | null;
};

/** The customer's answers the team heard another way (in person, on a call), by item `id`. */
export type WorkOrderDecisions = {
  approve?: Array<string>;
  decline?: Array<string>;
  /** Items to ask about again. */
  pending?: Array<string>;
};

/** A part or labour line. */
export type WorkOrderItem = {
  id: string;
  /** A `part` is a product; `labour` is a service. */
  kind: "part" | "labour";
  /** The product or service of the catalog it is, when it is one. A part that counts stock leaves it when the work order is delivered. */
  product_id: string | null;
  name: string;
  quantity: number;
  unit_price: Money;
  total: Money;
  /** The customer's answer. Only `approved` items are charged; one changed after its quote went out is `pending` again. */
  decision: "pending" | "approved" | "declined";
  /** Who answered: the customer on WhatsApp, or the team for them. */
  decided_by: "customer" | "team" | null;
  decided_at: string | null;
  /** The quote it was sent in. Null until it is. */
  quote_revision: number | null;
};

export type WorkOrderItemCreate = {
  kind: "part" | "labour";
  /** The product (a part) or service (labour) of the catalog. Left out or null: a line written freely. */
  product_id?: string | null;
  name: string;
  quantity: number;
  /** In the currency's minor unit. */
  unit_price: number;
};

export type WorkOrderItemDelete = {
  item_id: string;
};

/** The whole line as it should be. Changing its name, quantity or price after its quote went out makes it `pending` again. */
export type WorkOrderItemUpdate = {
  item_id: string;
  kind: "part" | "labour";
  /** The product (a part) or service (labour) of the catalog. Left out or null: a line written freely. */
  product_id?: string | null;
  name: string;
  quantity: number;
  /** In the currency's minor unit. */
  unit_price: number;
};

export type WorkOrderList = {
  object: "list";
  data: Array<WorkOrder>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

export type WorkOrderMove = {
  stage_id: string;
  /** The `revision` you read. When the work order moved since, nothing changes and the answer is `work_order.stale`. Left out: it moves whatever happened before. */
  revision?: number;
  /** `false` keeps the customer from being told, even when the stage notifies. */
  notify_customer?: boolean;
};

export type WorkOrderPayment = {
  /** How the customer paid. */
  method: "cash" | "bank_transfer" | "card" | "other";
  /** What was collected. Left out, it is everything the work order still owes. */
  amount?: {
    amount: number;
    currency: string;
  };
  /** Your id for the payment. Sending the same one again records nothing new, so a retry is safe. */
  external_id?: string;
  note?: string;
  /** Whether the customer gets the receipt on WhatsApp. Left out, the business's own rule decides. */
  notify_customer?: boolean;
};

/** A column of a location's work order board. */
export type WorkOrderStage = {
  id: string;
  object: "work_order_stage";
  location_id: string;
  name: string;
  /** What the stage means. `requested` holds what customers asked for in the chat until the team takes it, `ready` is the one with the work done (the customer is told to pick up, unless the team works at the customer's), `delivered` closes the work order and `canceled` closes it without the work. */
  kind: "requested" | "received" | "diagnosis" | "quote" | "in_progress" | "waiting" | "ready" | "delivered" | "canceled";
  /** Whether the customer is told on WhatsApp when a work order enters it. */
  notifies_customer: boolean;
  /** Its place on the board, from 0 on the left. */
  position: number;
};

export type WorkOrderStageList = {
  object: "list";
  data: Array<WorkOrderStage>;
  /** Send it as `cursor` to read the next page. Null on the last page. */
  next_cursor: string | null;
};

/** A field left out keeps its value and `null` clears it. */
export type WorkOrderUpdate = {
  problem?: string | null;
  diagnosis?: string | null;
  reading?: number | null;
  promised_at?: string | null;
};

/**
 * The Wonkka API. `new Wonkka({ apiKey })`, then a method per endpoint,
 * grouped by resource: `wonkka.products.list()`.
 */
export class Wonkka {
  readonly #client: WonkkaClient;

  constructor(options: WonkkaOptions) {
    this.#client = new WonkkaClient(options);
  }

  readonly account = {
    /** Retrieve the account. */
    retrieve: (): Promise<Account> =>
      this.#client.request("GET", "/account"),
  };

  readonly locations = {
    /** List locations. */
    list: (query: { limit?: number; cursor?: string } = {}): Promise<LocationList> =>
      this.#client.request("GET", "/locations", { query }),
  };

  readonly products = {
    /** List products. */
    list: (query: { limit?: number; cursor?: string; location_id?: string; active?: boolean; updated_after?: string; category_id?: string; kind?: "item" | "family" | "bundle"; parent_id?: string } = {}): Promise<ProductList> =>
      this.#client.request("GET", "/products", { query }),
    /** Retrieve a product. */
    retrieve: (id: string, query: { location_id?: string } = {}): Promise<Product> =>
      this.#client.request("GET", `/products/${pathId(id)}`, { query }),
    /** Sync products. */
    sync: (body: ProductSyncRequest, query: { location_id?: string } = {}): Promise<ProductSync> =>
      this.#client.request("POST", "/products/batch", { body, query }),
    /** Delete a product. */
    delete: (id: string, body: {}, query: { location_id?: string } = {}): Promise<ProductDeleted> =>
      this.#client.request("POST", `/products/${pathId(id)}/delete`, { body, query }),
    /** Adjust a product's stock. */
    adjustStock: (id: string, body: ProductStockAdjustRequest, query: { location_id?: string } = {}): Promise<Product> =>
      this.#client.request("POST", `/products/${pathId(id)}/stock`, { body, query }),
    /** List a product's stock adjustments. */
    listStockAdjustments: (id: string, query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<StockAdjustmentList> =>
      this.#client.request("GET", `/products/${pathId(id)}/stock-adjustments`, { query }),
    /** Mark products as sold out or available. */
    setAvailability: (body: ProductAvailabilityRequest, query: { location_id?: string } = {}): Promise<ProductAvailabilityList> =>
      this.#client.request("POST", "/products/availability", { body, query }),
    /** Mark option answers sold out or back. */
    setOptionAnswersAvailability: (body: OptionAnswerAvailabilityRequest, query: { location_id?: string } = {}): Promise<OptionAnswerAvailabilityList> =>
      this.#client.request("POST", "/product-options/availability", { body, query }),
    /** Sync a product's options. */
    syncOptions: (id: string, body: ProductOptionsSyncRequest, query: { location_id?: string } = {}): Promise<Product> =>
      this.#client.request("PUT", `/products/${pathId(id)}/options`, { body, query }),
    /** List categories. */
    listCategories: (query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<CategoryList> =>
      this.#client.request("GET", "/categories", { query }),
  };

  readonly discounts = {
    /** List promotions. */
    listPromotions: (query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<PromotionList> =>
      this.#client.request("GET", "/promotions", { query }),
    /** List discount codes. */
    listCodes: (query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<DiscountCodeList> =>
      this.#client.request("GET", "/discount-codes", { query }),
    /** Create a discount code. */
    createCode: (body: DiscountCodeCreate, query: { location_id?: string } = {}): Promise<DiscountCode> =>
      this.#client.request("POST", "/discount-codes", { body, query }),
    /** Check a discount code. */
    validateCode: (body: DiscountCodeValidate, query: { location_id?: string } = {}): Promise<DiscountCodeValidation> =>
      this.#client.request("POST", "/discount-codes/validate", { body, query }),
    /** List loyalty cards. */
    listLoyaltyPrograms: (query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<LoyaltyProgramList> =>
      this.#client.request("GET", "/loyalty-programs", { query }),
    /** Retrieve a customer's loyalty cards. */
    retrieveCustomerLoyalty: (id: string, query: { location_id?: string } = {}): Promise<CustomerLoyalty> =>
      this.#client.request("GET", `/customers/${pathId(id)}/loyalty`, { query }),
    /** List gift cards. */
    listGiftCards: (query: { limit?: number; cursor?: string; location_id?: string; customer_id?: string } = {}): Promise<GiftCardList> =>
      this.#client.request("GET", "/gift-cards", { query }),
    /** Retrieve a gift card. */
    retrieveGiftCard: (id: string): Promise<GiftCard> =>
      this.#client.request("GET", `/gift-cards/${pathId(id)}`),
    /** Sell a gift card. */
    createGiftCard: (body: GiftCardCreate, query: { location_id?: string } = {}): Promise<GiftCard> =>
      this.#client.request("POST", "/gift-cards", { body, query }),
    /** Cancel a gift card. */
    cancelGiftCard: (id: string, body: {}): Promise<GiftCard> =>
      this.#client.request("POST", `/gift-cards/${pathId(id)}/cancel`, { body }),
  };

  readonly customers = {
    /** List customers. */
    list: (query: { limit?: number; cursor?: string; phone?: string; email?: string; document_number?: string; external_id?: string; updated_after?: string; query?: string } = {}): Promise<CustomerList> =>
      this.#client.request("GET", "/customers", { query }),
    /** Retrieve a customer. */
    retrieve: (id: string): Promise<Customer> =>
      this.#client.request("GET", `/customers/${pathId(id)}`),
    /** Create or update a customer. */
    sync: (id: string, body: CustomerWrite, query: { location_id?: string } = {}): Promise<Customer> =>
      this.#client.request("PUT", `/customers/${pathId(id)}`, { body, query }),
    /** Retrieve a customer's insights. */
    retrieveInsights: (id: string, query: { location_id?: string } = {}): Promise<CustomerInsights> =>
      this.#client.request("GET", `/customers/${pathId(id)}/insights`, { query }),
    /** Retrieve a customer's notes. */
    retrieveNotes: (id: string): Promise<CustomerNotes> =>
      this.#client.request("GET", `/customers/${pathId(id)}/notes`),
    /** Replace a customer's notes. */
    updateNotes: (id: string, body: CustomerNotesWrite): Promise<CustomerNotes> =>
      this.#client.request("PUT", `/customers/${pathId(id)}/notes`, { body }),
  };

  readonly records = {
    /** List record types. */
    listTypes: (query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<RecordTypeList> =>
      this.#client.request("GET", "/record-types", { query }),
    /** Retrieve how a customer stands with their records. */
    retrieveCustomerStanding: (id: string, query: { location_id?: string; attendee_name?: string } = {}): Promise<CustomerRecordStanding> =>
      this.#client.request("GET", `/customers/${pathId(id)}/record-standing`, { query }),
    /** List a customer's records. */
    listCustomer: (id: string, query: { limit?: number; cursor?: string; location_id?: string; record_type_id?: string } = {}): Promise<CustomerRecordList> =>
      this.#client.request("GET", `/customers/${pathId(id)}/records`, { query }),
    /** Ask a customer for a record. */
    createRequest: (body: RecordRequestCreate, query: { location_id?: string } = {}): Promise<RecordRequest> =>
      this.#client.request("POST", "/record-requests", { body, query }),
    /** Cancel a record request. */
    cancelRequest: (id: string, body: {}): Promise<RecordRequest> =>
      this.#client.request("POST", `/record-requests/${pathId(id)}/cancel`, { body }),
  };

  readonly conversations = {
    /** List conversations. */
    list: (query: { limit?: number; cursor?: string; location_id?: string; state?: "open" | "resolved"; needs_attention?: boolean; unread?: boolean; customer_id?: string; phone?: string; label_id?: string; query?: string } = {}): Promise<ConversationList> =>
      this.#client.request("GET", "/conversations", { query }),
    /** Retrieve a conversation. */
    retrieve: (id: string): Promise<Conversation> =>
      this.#client.request("GET", `/conversations/${pathId(id)}`),
    /** List a conversation's messages. */
    listMessages: (id: string, query: { limit?: number; cursor?: string } = {}): Promise<MessageList> =>
      this.#client.request("GET", `/conversations/${pathId(id)}/messages`, { query }),
    /** Send a message. */
    sendMessage: (id: string, body: MessageSend): Promise<Message> =>
      this.#client.request("POST", `/conversations/${pathId(id)}/messages`, { body }),
    /** Take a conversation. */
    hold: (id: string, body: {}): Promise<Conversation> =>
      this.#client.request("POST", `/conversations/${pathId(id)}/hold`, { body }),
    /** Give a conversation back. */
    release: (id: string, body: {}): Promise<Conversation> =>
      this.#client.request("POST", `/conversations/${pathId(id)}/release`, { body }),
    /** Resolve a conversation. */
    resolve: (id: string, body: {}): Promise<Conversation> =>
      this.#client.request("POST", `/conversations/${pathId(id)}/resolve`, { body }),
  };

  readonly surveys = {
    /** List survey responses. */
    listResponses: (query: { limit?: number; cursor?: string; location_id?: string; kind?: "service" | "agent"; rating?: "great" | "good" | "poor" | "helpful" | "unhelpful"; customer_id?: string; responded_after?: string } = {}): Promise<SurveyResponseList> =>
      this.#client.request("GET", "/survey-responses", { query }),
  };

  readonly assistant = {
    /** Retrieve the assistant's knowledge. */
    retrieveKnowledge: (query: { location_id?: string } = {}): Promise<AssistantKnowledge> =>
      this.#client.request("GET", "/assistant/knowledge", { query }),
    /** Update the assistant's knowledge. */
    updateKnowledge: (body: AssistantKnowledgeWrite, query: { location_id?: string } = {}): Promise<AssistantKnowledge> =>
      this.#client.request("PUT", "/assistant/knowledge", { body, query }),
  };

  readonly orders = {
    /** List orders. */
    list: (query: { limit?: number; cursor?: string; location_id?: string; status?: "pending_payment" | "confirmed" | "completed" | "canceled" | "expired"; created_after?: string; created_before?: string; updated_after?: string; customer_id?: string; external_id?: string } = {}): Promise<OrderList> =>
      this.#client.request("GET", "/orders", { query }),
    /** Retrieve an order. */
    retrieve: (id: string): Promise<Order> =>
      this.#client.request("GET", `/orders/${pathId(id)}`),
    /** Create an order. */
    create: (body: OrderCreate, query: { location_id?: string } = {}): Promise<Order> =>
      this.#client.request("POST", "/orders", { body, query }),
    /** Retrieve delivery options. */
    retrieveDeliveryOptions: (query: { location_id?: string; date?: string; zone_id?: string } = {}): Promise<DeliveryOptions> =>
      this.#client.request("GET", "/delivery-options", { query }),
    /** Move an order forward. */
    progress: (id: string, body: OrderProgress): Promise<Order> =>
      this.#client.request("POST", `/orders/${pathId(id)}/progress`, { body }),
    /** Cancel an order. */
    cancel: (id: string, body: OrderCancel): Promise<Order> =>
      this.#client.request("POST", `/orders/${pathId(id)}/cancel`, { body }),
    /** Change an order. */
    update: (id: string, body: OrderUpdate): Promise<OrderChange> =>
      this.#client.request("PUT", `/orders/${pathId(id)}`, { body }),
    /** Record a payment collected elsewhere. */
    recordPayment: (id: string, body: OrderPayment): Promise<Order> =>
      this.#client.request("POST", `/orders/${pathId(id)}/payments`, { body }),
    /** Quote an order. */
    quote: (body: OrderCreate, query: { location_id?: string } = {}): Promise<OrderQuote> =>
      this.#client.request("POST", "/orders/quote", { body, query }),
    /** Retrieve order settings. */
    retrieveSettings: (query: { location_id?: string } = {}): Promise<OrderSettings> =>
      this.#client.request("GET", "/order-settings", { query }),
    /** Reschedule an order. */
    reschedule: (id: string, body: OrderReschedule): Promise<Order> =>
      this.#client.request("POST", `/orders/${pathId(id)}/reschedule`, { body }),
    /** Announce a delay. */
    delay: (id: string, body: OrderDelay): Promise<Order> =>
      this.#client.request("POST", `/orders/${pathId(id)}/delay`, { body }),
    /** List quotes. */
    listQuotes: (query: { limit?: number; cursor?: string; location_id?: string; customer_id?: string; created_after?: string } = {}): Promise<QuoteList> =>
      this.#client.request("GET", "/quotes", { query }),
    /** Retrieve a quote. */
    retrieveQuote: (id: string): Promise<Quote> =>
      this.#client.request("GET", `/quotes/${pathId(id)}`),
  };

  readonly bookings = {
    /** List bookings. */
    list: (query: { limit?: number; cursor?: string; location_id?: string; status?: "pending_payment" | "confirmed" | "completed" | "canceled" | "expired"; starts_after?: string; starts_before?: string; updated_after?: string; customer_id?: string; professional_id?: string; service_id?: string; sort?: "created_at" | "starts_at" } = {}): Promise<BookingList> =>
      this.#client.request("GET", "/bookings", { query }),
    /** Retrieve a booking. */
    retrieve: (id: string): Promise<Booking> =>
      this.#client.request("GET", `/bookings/${pathId(id)}`),
    /** Create a booking. */
    create: (body: BookingCreate, query: { location_id?: string } = {}): Promise<Booking> =>
      this.#client.request("POST", "/bookings", { body, query }),
    /** Cancel a booking. */
    cancel: (id: string, body: BookingCancel): Promise<Booking> =>
      this.#client.request("POST", `/bookings/${pathId(id)}/cancel`, { body }),
    /** Create several bookings. */
    createGroup: (body: BookingGroupCreate, query: { location_id?: string } = {}): Promise<BookingGroup> =>
      this.#client.request("POST", "/booking-groups", { body, query }),
    /** Preview repeating a booking. */
    previewRepeat: (id: string, body: BookingRepeatPreviewCreate): Promise<BookingRepeatPreview> =>
      this.#client.request("POST", `/bookings/${pathId(id)}/repeat/preview`, { body }),
    /** Repeat a booking. */
    repeat: (id: string, body: BookingRepeatCreate): Promise<BookingRepeat> =>
      this.#client.request("POST", `/bookings/${pathId(id)}/repeat`, { body }),
    /** Reschedule a booking. */
    reschedule: (id: string, body: BookingReschedule): Promise<Booking> =>
      this.#client.request("POST", `/bookings/${pathId(id)}/reschedule`, { body }),
    /** Retrieve how long a rental can be kept. */
    retrieveRentalExtension: (id: string): Promise<RentalExtension> =>
      this.#client.request("GET", `/bookings/${pathId(id)}/extension`),
    /** Extend a rental. */
    extendRental: (id: string, body: RentalExtend): Promise<Booking> =>
      this.#client.request("POST", `/bookings/${pathId(id)}/extend`, { body }),
    /** Mark a booking's attendance. */
    markAttendance: (id: string, body: BookingAttendance): Promise<Booking> =>
      this.#client.request("POST", `/bookings/${pathId(id)}/attendance`, { body }),
    /** Retrieve the booking rules. */
    retrieveSettings: (query: { location_id?: string } = {}): Promise<BookingSettings> =>
      this.#client.request("GET", "/booking-settings", { query }),
    /** List blocks. */
    listBlocks: (query: { limit?: number; cursor?: string; location_id?: string; ends_after?: string; starts_before?: string; professional_id?: string; resource_id?: string } = {}): Promise<BlockList> =>
      this.#client.request("GET", "/blocks", { query }),
    /** Create a block. */
    createBlock: (body: BlockCreate, query: { location_id?: string } = {}): Promise<Block> =>
      this.#client.request("POST", "/blocks", { body, query }),
    /** Delete a block. */
    deleteBlock: (id: string, body: {}): Promise<BlockDeleted> =>
      this.#client.request("POST", `/blocks/${pathId(id)}/delete`, { body }),
    /** List hours changes. */
    listHoursChanges: (query: { limit?: number; cursor?: string; location_id?: string; professional_id?: string } = {}): Promise<HoursChangeList> =>
      this.#client.request("GET", "/hours-changes", { query }),
    /** Create an hours change. */
    createHoursChange: (body: HoursChangeCreate, query: { location_id?: string } = {}): Promise<HoursChange> =>
      this.#client.request("POST", "/hours-changes", { body, query }),
    /** Delete an hours change. */
    deleteHoursChange: (id: string, body: {}): Promise<HoursChangeDeleted> =>
      this.#client.request("POST", `/hours-changes/${pathId(id)}/delete`, { body }),
    /** List services. */
    listServices: (query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<ServiceList> =>
      this.#client.request("GET", "/services", { query }),
    /** Retrieve a service. */
    retrieveService: (id: string): Promise<Service> =>
      this.#client.request("GET", `/services/${pathId(id)}`),
    /** Sync services. */
    syncServices: (body: ServiceSyncRequest, query: { location_id?: string } = {}): Promise<ServiceSync> =>
      this.#client.request("POST", "/services/batch", { body, query }),
    /** Retrieve a service's free times. */
    retrieveServiceAvailability: (id: string, query: { date?: string; date_from?: string; date_to?: string; professional_id?: string; stay_units?: number; stay_unit?: "day" | "night" | "week" | "half_month" | "month" } = {}): Promise<Availability> =>
      this.#client.request("GET", `/services/${pathId(id)}/availability`, { query }),
    /** List professionals. */
    listProfessionals: (query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<ProfessionalList> =>
      this.#client.request("GET", "/professionals", { query }),
    /** Retrieve a professional. */
    retrieveProfessional: (id: string): Promise<Professional> =>
      this.#client.request("GET", `/professionals/${pathId(id)}`),
    /** Record a booking's payment collected elsewhere. */
    recordPayment: (id: string, body: BookingPayment): Promise<Booking> =>
      this.#client.request("POST", `/bookings/${pathId(id)}/payments`, { body }),
  };

  readonly classes = {
    /** List classes. */
    list: (query: { limit?: number; cursor?: string; location_id?: string; status?: "scheduled" | "canceled"; starts_after?: string; starts_before?: string } = {}): Promise<ClassList> =>
      this.#client.request("GET", "/classes", { query }),
    /** Retrieve a class. */
    retrieve: (id: string): Promise<ClassSession> =>
      this.#client.request("GET", `/classes/${pathId(id)}`),
    /** Cancel a class. */
    cancel: (id: string, body: ClassCancel): Promise<ClassSession> =>
      this.#client.request("POST", `/classes/${pathId(id)}/cancel`, { body }),
    /** List class services. */
    listServices: (query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<ClassServiceList> =>
      this.#client.request("GET", "/class-services", { query }),
    /** List class schedules. */
    listSchedules: (query: { limit?: number; cursor?: string; location_id?: string; service_id?: string } = {}): Promise<ClassScheduleList> =>
      this.#client.request("GET", "/class-schedules", { query }),
  };

  readonly enrollments = {
    /** List enrollments. */
    list: (query: { limit?: number; cursor?: string; location_id?: string; class_session_id?: string; status?: "enrolled" | "waitlisted" | "canceled"; customer_id?: string; starts_after?: string; starts_before?: string } = {}): Promise<EnrollmentList> =>
      this.#client.request("GET", "/enrollments", { query }),
    /** Retrieve an enrollment. */
    retrieve: (id: string): Promise<Enrollment> =>
      this.#client.request("GET", `/enrollments/${pathId(id)}`),
    /** Create an enrollment. */
    create: (body: EnrollmentCreate): Promise<Enrollment> =>
      this.#client.request("POST", "/enrollments", { body }),
    /** Cancel an enrollment. */
    cancel: (id: string, body: EnrollmentCancel): Promise<Enrollment> =>
      this.#client.request("POST", `/enrollments/${pathId(id)}/cancel`, { body }),
    /** Mark attendance. */
    markAttendance: (id: string, body: EnrollmentAttendance): Promise<Enrollment> =>
      this.#client.request("POST", `/enrollments/${pathId(id)}/attendance`, { body }),
    /** Move an enrollment. */
    move: (id: string, body: EnrollmentMove): Promise<Enrollment> =>
      this.#client.request("POST", `/enrollments/${pathId(id)}/move`, { body }),
    /** Record an enrollment's payment collected elsewhere. */
    recordPayment: (id: string, body: EnrollmentPayment): Promise<Enrollment> =>
      this.#client.request("POST", `/enrollments/${pathId(id)}/payments`, { body }),
  };

  readonly memberships = {
    /** List membership plans. */
    listPlans: (query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<MembershipPlanList> =>
      this.#client.request("GET", "/membership-plans", { query }),
    /** List memberships. */
    list: (query: { limit?: number; cursor?: string; location_id?: string; status?: "active" | "past_due" | "paused" | "canceled" | "expired"; customer_id?: string } = {}): Promise<MembershipList> =>
      this.#client.request("GET", "/memberships", { query }),
    /** Retrieve a membership. */
    retrieve: (id: string): Promise<Membership> =>
      this.#client.request("GET", `/memberships/${pathId(id)}`),
    /** Create a membership. */
    create: (body: MembershipCreate, query: { location_id?: string } = {}): Promise<Membership> =>
      this.#client.request("POST", "/memberships", { body, query }),
    /** Cancel a membership. */
    cancel: (id: string, body: MembershipCancel): Promise<Membership> =>
      this.#client.request("POST", `/memberships/${pathId(id)}/cancel`, { body }),
    /** Pause a membership. */
    pause: (id: string, body: MembershipPause): Promise<Membership> =>
      this.#client.request("POST", `/memberships/${pathId(id)}/pause`, { body }),
    /** Resume a membership. */
    resume: (id: string, body: {}): Promise<Membership> =>
      this.#client.request("POST", `/memberships/${pathId(id)}/resume`, { body }),
    /** Renew a membership. */
    renew: (id: string, body: MembershipRenew): Promise<Membership> =>
      this.#client.request("POST", `/memberships/${pathId(id)}/renew`, { body }),
    /** Set a member's schedule. */
    setSchedule: (id: string, body: MembershipSchedule): Promise<Membership> =>
      this.#client.request("PUT", `/memberships/${pathId(id)}/schedule`, { body }),
    /** Set the uses of a benefit. */
    adjustBenefit: (id: string, body: MembershipBenefitAdjust): Promise<Membership> =>
      this.#client.request("POST", `/memberships/${pathId(id)}/benefit-usage`, { body }),
    /** List membership coupons. */
    listCoupons: (query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<MembershipCouponList> =>
      this.#client.request("GET", "/membership-coupons", { query }),
    /** Retrieve a member's coupon. */
    retrieveCoupon: (id: string): Promise<MembershipCouponState> =>
      this.#client.request("GET", `/memberships/${pathId(id)}/coupon`),
    /** Preview a member's coupon. */
    previewCoupon: (id: string, body: MembershipCouponPreviewRequest): Promise<MembershipCouponPreview> =>
      this.#client.request("POST", `/memberships/${pathId(id)}/coupon/preview`, { body }),
    /** Set a member's coupon. */
    setCoupon: (id: string, body: MembershipCouponSet): Promise<MembershipCouponState> =>
      this.#client.request("PUT", `/memberships/${pathId(id)}/coupon`, { body }),
  };

  readonly access = {
    /** Check access. */
    check: (body: AccessCheckCreate, query: { location_id?: string } = {}): Promise<AccessCheck> =>
      this.#client.request("POST", "/access-checks", { body, query }),
    /** Create a check-in. */
    createCheckIn: (body: CheckInCreate): Promise<CheckIn> =>
      this.#client.request("POST", "/check-ins", { body }),
    /** List check-ins. */
    listCheckIns: (query: { limit?: number; cursor?: string; location_id?: string; customer_id?: string; checked_in_after?: string; checked_in_before?: string } = {}): Promise<CheckInList> =>
      this.#client.request("GET", "/check-ins", { query }),
  };

  readonly payments = {
    /** List payments. */
    list: (query: { limit?: number; cursor?: string; location_id?: string; status?: "pending" | "pending_review" | "paid" | "refund_processing" | "refunded" | "disputed" | "failed" | "canceled" | "expired"; method?: "cash" | "bank_transfer" | "card" | "other"; paid_after?: string; paid_before?: string; order_id?: string; booking_id?: string; enrollment_id?: string; membership_id?: string; work_order_id?: string; table_reservation_id?: string; customer_id?: string } = {}): Promise<PaymentList> =>
      this.#client.request("GET", "/payments", { query }),
    /** Retrieve a payment. */
    retrieve: (id: string): Promise<Payment> =>
      this.#client.request("GET", `/payments/${pathId(id)}`),
    /** Ask a customer to pay. */
    createRequest: (body: PaymentRequest): Promise<Payment> =>
      this.#client.request("POST", "/payment-requests", { body }),
    /** Annul a recorded payment. */
    void: (id: string, body: PaymentVoid): Promise<Payment> =>
      this.#client.request("POST", `/payments/${pathId(id)}/void`, { body }),
    /** Confirm a transfer. */
    confirm: (id: string, body: PaymentConfirm): Promise<Payment> =>
      this.#client.request("POST", `/payments/${pathId(id)}/confirm`, { body }),
    /** Reject a reported transfer. */
    reject: (id: string, body: PaymentReject): Promise<Payment> =>
      this.#client.request("POST", `/payments/${pathId(id)}/reject`, { body }),
    /** Close a payment link. */
    cancelRequest: (id: string, body: {}): Promise<Payment> =>
      this.#client.request("POST", `/payment-requests/${pathId(id)}/cancel`, { body }),
    /** Charge while the buyer waits. */
    startLiveCharge: (body: LiveChargeCreate): Promise<LiveCharge> =>
      this.#client.request("POST", "/live-charges", { body }),
    /** Retrieve a live charge. */
    retrieveLiveCharge: (id: string): Promise<LiveCharge> =>
      this.#client.request("GET", `/live-charges/${pathId(id)}`),
    /** Call off a live charge. */
    cancelLiveCharge: (id: string, body: {}): Promise<LiveCharge> =>
      this.#client.request("POST", `/live-charges/${pathId(id)}/cancel`, { body }),
    /** Refund a payment. */
    refund: (id: string, body: RefundCreate): Promise<Refund> =>
      this.#client.request("POST", `/payments/${pathId(id)}/refunds`, { body }),
    /** List till shifts. */
    listCashShifts: (query: { limit?: number; cursor?: string; location_id?: string } = {}): Promise<CashShiftList> =>
      this.#client.request("GET", "/cash-shifts", { query }),
    /** Retrieve a till shift. */
    retrieveCashShift: (id: string, query: { location_id?: string } = {}): Promise<CashShiftDetail> =>
      this.#client.request("GET", `/cash-shifts/${pathId(id)}`, { query }),
    /** List refunds. */
    listRefunds: (query: { limit?: number; cursor?: string; location_id?: string; payment_id?: string; status?: "pending" | "completed" | "failed" | "in_review" } = {}): Promise<RefundList> =>
      this.#client.request("GET", "/refunds", { query }),
    /** Retrieve a refund. */
    retrieveRefund: (id: string): Promise<Refund> =>
      this.#client.request("GET", `/refunds/${pathId(id)}`),
    /** List disputes. */
    listDisputes: (query: { limit?: number; cursor?: string; location_id?: string; payment_id?: string; status?: "open" | "won" | "lost" } = {}): Promise<DisputeList> =>
      this.#client.request("GET", "/disputes", { query }),
    /** Retrieve a dispute. */
    retrieveDispute: (id: string): Promise<Dispute> =>
      this.#client.request("GET", `/disputes/${pathId(id)}`),
  };

  readonly workOrders = {
    /** List work order stages. */
    listStages: (query: { location_id?: string } = {}): Promise<WorkOrderStageList> =>
      this.#client.request("GET", "/work-order-stages", { query }),
    /** List asset kinds. */
    listAssetKinds: (query: { location_id?: string } = {}): Promise<AssetKindList> =>
      this.#client.request("GET", "/asset-kinds", { query }),
    /** List assets. */
    listAssets: (query: { limit?: number; cursor?: string; location_id?: string; customer_id?: string; kind_id?: string; updated_after?: string } = {}): Promise<AssetList> =>
      this.#client.request("GET", "/assets", { query }),
    /** Retrieve an asset. */
    retrieveAsset: (id: string): Promise<Asset> =>
      this.#client.request("GET", `/assets/${pathId(id)}`),
    /** Create an asset. */
    createAsset: (body: AssetCreate): Promise<Asset> =>
      this.#client.request("POST", "/assets", { body }),
    /** Update an asset. */
    updateAsset: (id: string, body: AssetUpdate): Promise<Asset> =>
      this.#client.request("PUT", `/assets/${pathId(id)}`, { body }),
    /** List work orders. */
    list: (query: { limit?: number; cursor?: string; location_id?: string; customer_id?: string; asset_id?: string; stage_id?: string; status?: "open" | "delivered" | "canceled"; updated_after?: string } = {}): Promise<WorkOrderList> =>
      this.#client.request("GET", "/work-orders", { query }),
    /** Retrieve a work order. */
    retrieve: (id: string): Promise<WorkOrder> =>
      this.#client.request("GET", `/work-orders/${pathId(id)}`),
    /** Create a work order. */
    create: (body: WorkOrderCreate): Promise<WorkOrder> =>
      this.#client.request("POST", "/work-orders", { body }),
    /** Update a work order. */
    update: (id: string, body: WorkOrderUpdate): Promise<WorkOrder> =>
      this.#client.request("PUT", `/work-orders/${pathId(id)}`, { body }),
    /** Add an item to a work order. */
    addItem: (id: string, body: WorkOrderItemCreate): Promise<WorkOrder> =>
      this.#client.request("POST", `/work-orders/${pathId(id)}/items`, { body }),
    /** Update a work order item. */
    updateItem: (id: string, body: WorkOrderItemUpdate): Promise<WorkOrder> =>
      this.#client.request("POST", `/work-orders/${pathId(id)}/items/update`, { body }),
    /** Delete a work order item. */
    deleteItem: (id: string, body: WorkOrderItemDelete): Promise<WorkOrder> =>
      this.#client.request("POST", `/work-orders/${pathId(id)}/items/delete`, { body }),
    /** Send a work order's quote. */
    sendQuote: (id: string, body: {}): Promise<WorkOrder> =>
      this.#client.request("POST", `/work-orders/${pathId(id)}/quote`, { body }),
    /** Record answers to a work order's items. */
    decideItems: (id: string, body: WorkOrderDecisions): Promise<WorkOrder> =>
      this.#client.request("POST", `/work-orders/${pathId(id)}/decisions`, { body }),
    /** Move a work order to another stage. */
    move: (id: string, body: WorkOrderMove): Promise<WorkOrder> =>
      this.#client.request("POST", `/work-orders/${pathId(id)}/move`, { body }),
    /** Record a work order's payment collected elsewhere. */
    recordPayment: (id: string, body: WorkOrderPayment): Promise<WorkOrder> =>
      this.#client.request("POST", `/work-orders/${pathId(id)}/payments`, { body }),
  };

  readonly diningRoom = {
    /** List tables. */
    listTables: (query: { location_id?: string } = {}): Promise<DiningTableList> =>
      this.#client.request("GET", "/tables", { query }),
    /** Retrieve the dining room's settings. */
    retrieveDiningSettings: (query: { location_id?: string } = {}): Promise<DiningSettings> =>
      this.#client.request("GET", "/dining-settings", { query }),
    /** List table bills. */
    listTableBills: (query: { limit?: number; cursor?: string; location_id?: string; status?: "open" | "closed"; table_id?: string; opened_after?: string } = {}): Promise<TableBillList> =>
      this.#client.request("GET", "/table-bills", { query }),
    /** Retrieve a table bill. */
    retrieveTableBill: (id: string): Promise<TableBill> =>
      this.#client.request("GET", `/table-bills/${pathId(id)}`),
    /** Open a table's bill. */
    openTableBill: (body: TableBillCreate, query: { location_id?: string } = {}): Promise<TableBill> =>
      this.#client.request("POST", "/table-bills", { body, query }),
    /** Update a table bill. */
    updateTableBill: (id: string, body: TableBillUpdate): Promise<TableBill> =>
      this.#client.request("POST", `/table-bills/${pathId(id)}`, { body }),
    /** Order for a table. */
    createTableBillOrder: (id: string, body: TableBillOrder): Promise<Order> =>
      this.#client.request("POST", `/table-bills/${pathId(id)}/orders`, { body }),
    /** Move a bill to another table. */
    moveTableBill: (id: string, body: TableBillMove): Promise<TableBill> =>
      this.#client.request("POST", `/table-bills/${pathId(id)}/move`, { body }),
    /** Record a table's payment. */
    recordTableBillPayment: (id: string, body: TableBillPayment): Promise<TableBill> =>
      this.#client.request("POST", `/table-bills/${pathId(id)}/payments`, { body }),
    /** Close a table's bill. */
    closeTableBill: (id: string, body: {}): Promise<TableBill> =>
      this.#client.request("POST", `/table-bills/${pathId(id)}/close`, { body }),
    /** Retrieve the free times for a table. */
    retrieveTableAvailability: (query: { location_id?: string; date: string; guests: number; area_id?: string }): Promise<TableAvailability> =>
      this.#client.request("GET", "/table-availability", { query }),
    /** List table reservations. */
    listTableReservations: (query: { limit?: number; cursor?: string; location_id?: string; status?: "awaiting_deposit" | "confirmed" | "seated" | "no_show" | "canceled"; starts_after?: string; starts_before?: string; customer_id?: string } = {}): Promise<TableReservationList> =>
      this.#client.request("GET", "/table-reservations", { query }),
    /** Retrieve a table reservation. */
    retrieveTableReservation: (id: string): Promise<TableReservation> =>
      this.#client.request("GET", `/table-reservations/${pathId(id)}`),
    /** Reserve a table. */
    createTableReservation: (body: TableReservationCreate, query: { location_id?: string } = {}): Promise<TableReservation> =>
      this.#client.request("POST", "/table-reservations", { body, query }),
    /** Update a table reservation. */
    updateTableReservation: (id: string, body: TableReservationUpdate): Promise<TableReservation> =>
      this.#client.request("POST", `/table-reservations/${pathId(id)}`, { body }),
    /** Cancel a table reservation. */
    cancelTableReservation: (id: string, body: TableReservationCancel): Promise<TableReservation> =>
      this.#client.request("POST", `/table-reservations/${pathId(id)}/cancel`, { body }),
    /** Seat a table reservation. */
    seatTableReservation: (id: string, body: TableReservationSeat): Promise<TableReservation> =>
      this.#client.request("POST", `/table-reservations/${pathId(id)}/seat`, { body }),
    /** Mark a table reservation as a no-show. */
    markTableReservationNoShow: (id: string, body: {}): Promise<TableReservation> =>
      this.#client.request("POST", `/table-reservations/${pathId(id)}/no-show`, { body }),
  };

  readonly invoices = {
    /** List invoices. */
    list: (query: { limit?: number; cursor?: string; location_id?: string; kind?: "invoice" | "credit_note"; payment_id?: string; customer_id?: string } = {}): Promise<InvoiceList> =>
      this.#client.request("GET", "/invoices", { query }),
    /** Retrieve an invoice. */
    retrieve: (id: string): Promise<Invoice> =>
      this.#client.request("GET", `/invoices/${pathId(id)}`),
  };

  readonly webhooks = {
    /** List webhook endpoints. */
    listEndpoints: (query: { limit?: number; cursor?: string } = {}): Promise<WebhookEndpointList> =>
      this.#client.request("GET", "/webhook-endpoints", { query }),
    /** Create a webhook endpoint. */
    createEndpoint: (body: WebhookEndpointCreate): Promise<WebhookEndpointCreated> =>
      this.#client.request("POST", "/webhook-endpoints", { body }),
    /** Update a webhook endpoint. */
    updateEndpoint: (id: string, body: WebhookEndpointUpdate): Promise<WebhookEndpoint> =>
      this.#client.request("PUT", `/webhook-endpoints/${pathId(id)}`, { body }),
    /** Delete a webhook endpoint. */
    deleteEndpoint: (id: string, body: {}): Promise<WebhookEndpointDeleted> =>
      this.#client.request("POST", `/webhook-endpoints/${pathId(id)}/delete`, { body }),
    /** Send a test event. */
    sendTest: (id: string, body: {}): Promise<WebhookTest> =>
      this.#client.request("POST", `/webhook-endpoints/${pathId(id)}/test`, { body }),
    /** List an endpoint's deliveries. */
    listDeliveries: (id: string, query: { limit?: number; cursor?: string; status?: "pending" | "delivered" | "failed" } = {}): Promise<WebhookDeliveryList> =>
      this.#client.request("GET", `/webhook-endpoints/${pathId(id)}/deliveries`, { query }),
    /** Send a delivery again. */
    retryDelivery: (id: string, body: {}): Promise<WebhookDelivery> =>
      this.#client.request("POST", `/webhook-deliveries/${pathId(id)}/retry`, { body }),
  };

  readonly events = {
    /** List events. */
    list: (query: { limit?: number; cursor?: string; type?: "order.created" | "order.updated" | "order.overdue" | "order_intake.updated" | "product.created" | "product.updated" | "product.deleted" | "product.stock_changed" | "table_bill.opened" | "table_bill.updated" | "table_bill.closed" | "table_reservation.created" | "table_reservation.updated" | "booking.created" | "booking.updated" | "class_session.created" | "class_session.updated" | "enrollment.created" | "enrollment.updated" | "enrollment.waitlist_offered" | "membership.created" | "membership.updated" | "membership.payment_due" | "membership.payment_paid" | "membership.expired" | "membership.plan_change_requested" | "membership.renewal_requested" | "check_in.created" | "work_order.created" | "work_order.updated" | "asset.created" | "asset.updated" | "service.created" | "service.updated" | "professional.created" | "professional.updated" | "block.created" | "block.deleted" | "customer.created" | "customer.updated" | "record.completed" | "conversation.handoff_requested" | "conversation.resolved" | "message.received" | "survey.responded" | "payment.created" | "payment.paid" | "payment.failed" | "payment.expired" | "payment.canceled" | "payment.refunded" | "payment.review_required" | "payment.disputed" | "invoice.issued" | "credit_note.issued" } = {}): Promise<EventList> =>
      this.#client.request("GET", "/events", { query }),
  };
}
