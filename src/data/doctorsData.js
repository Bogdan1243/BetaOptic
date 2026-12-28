// ============================================================================
// PROGRAM MEDICI COLABORATORI
// Modifică valoarea câmpului `schedule` pentru fiecare medic când afli programul.
// Poți folosi un singur text (ex: "Luni & Miercuri: 10:00 - 17:00")
// sau o listă pe mai multe rânduri (ex: ["Luni: 10:00 - 14:00", "Joi: 14:00 - 18:00"]).
// ============================================================================

export const DOCTORS_DATA = [
  {
    id: "dr-gherman-cristiana",
    name: "Dr. Gherman Cristiana",
    title: "Medic Primar Oftalmolog",
    schedule: [
        "Luni : 13:00 - 16:00",
        "Vineri : 11:00 - 13:30",
        "Sâmbătă : 10:00 - 13:00 (Alternativ)"
    ],
  },
  {
    id: "dr-oros-nicoleta",
    name: "Dr. Oroș Nicoleta",
    title: "Medic Specialist Oftalmolog",
    schedule: [
        "Marți : 13:00 - 18:00",
        "Miercuri : 13:00 - 18:00",
        "Sâmbătă : 10:00 - 13:00 (Alternativ)"

    ],
  },
];

export const OUTLET_DOCTORS_DATA = [
  {
    id: "dr-calaver-iancu-daniela",
    name: "Dr. Calaver Iancu Daniela",
    title: "Medic Specialist Oftalmolog",
    schedule: [
        "Joi : 15:30 - 17:30"
    ],
  },
  {
    id: "dr-costache-georgiana-larisa",
    name: "Dr. Costache Georgiana Larisa",
    title: "Medic Specialist Oftalmolog",
    schedule: [
        "Luni : 14:30 - 17:30",
        "Miercuri : 14:00 - 16:00"
    ],
  },
  {
    id: "dr-zinculescu-laura-miruna",
    name: "Dr. Zinculescu Laura Miruna",
    title: "Medic Specialist Oftalmolog",
    schedule: "Concediu maternal",
  },
];
