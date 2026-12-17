export interface ImageVariant {
  width: number;
  path: string;
}

export interface PublicImageMeta {
  width: number;
  height: number;
  lqip?: string;
  preview?: string;
  variants: ImageVariant[];
}

export interface SrcImageProgressiveMeta {
  width: number;
  height: number;
  lqip?: string;
  preview?: string;
}

export const PUBLIC_IMAGE_MANIFEST: Record<string, PublicImageMeta> = {
  "assets/aistudio/11_3_p48_-_frame_at_3m30s_65523404.jpg": {
    "width": 2560,
    "height": 1440,
    "lqip": "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAABwBACdASoYAA4APwlurk+rpiQiMAgBcCEJYgC7MoADf721jo8dui/hqrAXAAD+qcEuEXDsF5iHWJbxNgPzpcuY/kDPsA43MK2aXX6di4F2vNtIJ4IAPX/DPGBT69TdQ0DLCebwGJMNMIu+/nhB74zfoMhOCoJMLPW5clfFioMYmIDToQivPzwtgucQNonDREA+j2gA",
    "preview": "assets/opt/11_3_p48_-_frame_at_3m30s_655234_61d7ce9c-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/11_3_p48_-_frame_at_3m30s_655234_61d7ce9c-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/11_3_p48_-_frame_at_3m30s_655234_61d7ce9c-960w.webp"
      },
      {
        "width": 1600,
        "path": "assets/opt/11_3_p48_-_frame_at_3m30s_655234_61d7ce9c-1600w.webp"
      },
      {
        "width": 2200,
        "path": "assets/opt/11_3_p48_-_frame_at_3m30s_655234_61d7ce9c-2200w.webp"
      }
    ]
  },
  "assets/aistudio/11_3_p48_-_frame_at_3m35s_d81795ca.jpg": {
    "width": 2560,
    "height": 1440,
    "lqip": "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAAAwBACdASoYAA4APwlur0+rpiQiMAgBcCEJZgC/OCBj/kg6oXyX0u9So0AA8UQWBqnFFH425edmx7GGpLX2srbAGuclYLq85V2Pzkw3bXuJNwdFOuk6c1EojB3Mteh3GjJv4oViA/nggieCNd96K39MOlDSRwk16gZKr3sLkc+ceWTD1bf4nN4pjQgAAA==",
    "preview": "assets/opt/11_3_p48_-_frame_at_3m35s_d81795_5301a0bd-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/11_3_p48_-_frame_at_3m35s_d81795_5301a0bd-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/11_3_p48_-_frame_at_3m35s_d81795_5301a0bd-960w.webp"
      },
      {
        "width": 1600,
        "path": "assets/opt/11_3_p48_-_frame_at_3m35s_d81795_5301a0bd-1600w.webp"
      },
      {
        "width": 2200,
        "path": "assets/opt/11_3_p48_-_frame_at_3m35s_d81795_5301a0bd-2200w.webp"
      }
    ]
  },
  "assets/aistudio/11_3_p48_-_frame_at_3m47s_c6063ed7.jpg": {
    "width": 2560,
    "height": 1440,
    "lqip": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAAAQBACdASoYAA4APwlurk+rpiQiMAgBcCEJZACo9BojW6bQxEE16YwwwAD9N/KjCkBwO0uHBQrLGy2UZn1bjbgzUvsdjkvotjLvw/1K7gHn4PfaglTlS7M5mbXC1t4mCGkHnrl1kMCMbdfZgL24SGdiUNwlxn1jc8HooOWy/nQzsETdQdjOG6vqzIJh2QAA",
    "preview": "assets/opt/11_3_p48_-_frame_at_3m47s_c6063e_633f5c99-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/11_3_p48_-_frame_at_3m47s_c6063e_633f5c99-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/11_3_p48_-_frame_at_3m47s_c6063e_633f5c99-960w.webp"
      },
      {
        "width": 1600,
        "path": "assets/opt/11_3_p48_-_frame_at_3m47s_c6063e_633f5c99-1600w.webp"
      },
      {
        "width": 2200,
        "path": "assets/opt/11_3_p48_-_frame_at_3m47s_c6063e_633f5c99-2200w.webp"
      }
    ]
  },
  "assets/aistudio/2_218f39fc.png": {
    "width": 1280,
    "height": 595,
    "lqip": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAADQAwCdASoYAAsAPwlurk+rpiQiMAgBcCEJZwC7AB6QCQ2ZyceBygAA/ueTpXfwZuPOGdvnlk6zUS/pvnrDGenetOo5/raxG6wfCvWWidiuX0jl7+0vl51l1ZZbeAAA",
    "preview": "assets/opt/2_218f39fc_f825cb46-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/2_218f39fc_f825cb46-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/2_218f39fc_f825cb46-960w.webp"
      },
      {
        "width": 1280,
        "path": "assets/opt/2_218f39fc_f825cb46-1280w.webp"
      }
    ]
  },
  "assets/aistudio/3_1c27e851.png": {
    "width": 1280,
    "height": 598,
    "lqip": "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAADwAwCdASoYAAsAPwlur0+rpiQiMAgBcCEJZwCuHB6QCQ2Ni9xUwQ4AAP7nk6V38Gbjzhnb55ZOs1Ev6b56wxnp33hz9bBqbh9UmZWo9umoP/dxYHknG8RC01VosIlj2AAAAA==",
    "preview": "assets/opt/3_1c27e851_e27d3e6e-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/3_1c27e851_e27d3e6e-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/3_1c27e851_e27d3e6e-960w.webp"
      },
      {
        "width": 1280,
        "path": "assets/opt/3_1c27e851_e27d3e6e-1280w.webp"
      }
    ]
  },
  "assets/aistudio/4_ecbc4657.png": {
    "width": 1280,
    "height": 598,
    "lqip": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAABQAwCdASoYAAsAPwlur0+rpiQiMAgBcCEJZwC7AB6NmTIlgAD+55OlBl0gDJNqshXBFYcThjm9PW5WIqjz1s2mjt1vRjsfE4uZFbchBEAAAA==",
    "preview": "assets/opt/4_ecbc4657_b1920d0e-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/4_ecbc4657_b1920d0e-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/4_ecbc4657_b1920d0e-960w.webp"
      },
      {
        "width": 1280,
        "path": "assets/opt/4_ecbc4657_b1920d0e-1280w.webp"
      }
    ]
  },
  "assets/aistudio/Level1_699e1cde.png": {
    "width": 1232,
    "height": 480,
    "lqip": "data:image/webp;base64,UklGRtgAAABXRUJQVlA4WAoAAAAQAAAAFwAACAAAQUxQSGsAAAARV6CobSQ3uAR6330fi4uIgDuLz94P4Ta2baWiBG1AC3CIXUKnACckJLecFuRLmfe+IiL6j7Zt24RT0uoR1Qeyix1//cH8wS5ZTtBs2DlZD8IWO+XGfCWWNCtBUGCnCCJgKYKqA4kcmkHEUABWUDggRgAAAJADAJ0BKhgACQA/CW6uT6umJCIwCAFwIQlnAMiYLQepx7/9IAAA/u6t9D8MyAFxgffsZJFZAwv8XRElrj1W5OcC2OUAAAA=",
    "preview": "assets/opt/Level1_699e1cde_96231477-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/Level1_699e1cde_96231477-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/Level1_699e1cde_96231477-960w.webp"
      },
      {
        "width": 1232,
        "path": "assets/opt/Level1_699e1cde_96231477-1232w.webp"
      }
    ]
  },
  "assets/aistudio/Level2_7c1a893d.png": {
    "width": 1392,
    "height": 586,
    "lqip": "data:image/webp;base64,UklGRtQAAABXRUJQVlA4WAoAAAAQAAAAFwAACQAAQUxQSFsAAAARV6A0kiQ1508xPvuPiDCeaI8h4oNJrW1PziEDBf5RAgln0wCLI8Hnkb9lvp755mQ2iOh/hHEcxzaK4zj2F5J0B0mW3zsAaEYACGoRkUxprbW3kKTTP1sAqNQFAFZQOCBSAAAAUAMAnQEqGAAKAD8JcK9QK6YkIrAIAXAhCWUAvzgtExy9gAAA/u5UXx/8Rl4x/4g1Qd465lk3MjQ3OZHT1KGBtdrntgA/cf1sYomeMOf9N5mAAA==",
    "preview": "assets/opt/Level2_7c1a893d_6f84c366-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/Level2_7c1a893d_6f84c366-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/Level2_7c1a893d_6f84c366-960w.webp"
      },
      {
        "width": 1392,
        "path": "assets/opt/Level2_7c1a893d_6f84c366-1392w.webp"
      }
    ]
  },
  "assets/aistudio/Level3_4ed93913.png": {
    "width": 1736,
    "height": 1326,
    "lqip": "data:image/webp;base64,UklGRtIAAABXRUJQVlA4WAoAAAAQAAAAFwAAEQAAQUxQSF8AAAART6AmkiQ1l17G/OTmIyJ8pT7Ggg9GtW0rWb8BjwYawRowd5g6jLWAB9C69//hDxDRf7Vt2zDW5PS8EcTADnmfdf/g+nhfLo36YQH+egKvaICjEBEx0Wg6UOWR+CNxGABWUDggTAAAABADAJ0BKhgAEgA/CXqxU6unpCQoCqlwIQlpa08AGsXVIAD+7ng2AfsD8wIpm4wDCVw1Ij8RZJEbWCP7E/YjnWIVA+Dz3EodlUAAAAA=",
    "preview": "assets/opt/Level3_4ed93913_389de6d7-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/Level3_4ed93913_389de6d7-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/Level3_4ed93913_389de6d7-960w.webp"
      },
      {
        "width": 1736,
        "path": "assets/opt/Level3_4ed93913_389de6d7-1736w.webp"
      }
    ]
  },
  "assets/aistudio/Unity________baa266f9.png": {
    "width": 1536,
    "height": 908,
    "lqip": "data:image/webp;base64,UklGRroAAABXRUJQVlA4WAoAAAAQAAAAFwAADQAAQUxQSCEAAAARJ/D8/4iICzMBk4AWIIJR6B9sn39E/ydgBSsadG9lSQEAVlA4IHIAAAAwBACdASoYAA4APwlwr0+rpiQiMAgBcCEJZACdMoADYYIkJXavQzke6gAA/us74aH6H7MfI6B/bdF7Up3bFQ6sQyl4R0RfUQqMPzKJY/+jLIgJWjukfQ7Y3SuCHhgJWq/z0fJX6ZCPFNsW59laAp3SAAA=",
    "preview": "assets/opt/Unity________baa266f9_fc719d49-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/Unity________baa266f9_fc719d49-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/Unity________baa266f9_fc719d49-960w.webp"
      },
      {
        "width": 1536,
        "path": "assets/opt/Unity________baa266f9_fc719d49-1536w.webp"
      }
    ]
  },
  "assets/aistudio/__1_670abe8a.png": {
    "width": 4220,
    "height": 5964,
    "lqip": "data:image/webp;base64,UklGRrAAAABXRUJQVlA4IKQAAADwBACdASoRABgAPwl4slMrpySiqAqpcCEJYgDCha0Ah7zGoNh/liv6qAzXFEJR6AAA/rOWNm2bPDhyb7n+NkCRypCc32FUKgIfGa99T+n89KHQ9wohAEXxwYrCvDSVhV9T09rQQNy/fzgXXMaSZgHZ3wZMUjn6oCOCy3MKf1I7g9uXwXukMR+klJq6z92ugO1nyfTK0tBrOLW38phP5aEDoJ/gAA==",
    "preview": "assets/opt/1_670abe8a_05624c68-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/1_670abe8a_05624c68-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/1_670abe8a_05624c68-960w.webp"
      },
      {
        "width": 1600,
        "path": "assets/opt/1_670abe8a_05624c68-1600w.webp"
      },
      {
        "width": 2200,
        "path": "assets/opt/1_670abe8a_05624c68-2200w.webp"
      }
    ]
  },
  "assets/aistudio/__2_b826fb1b.png": {
    "width": 4220,
    "height": 5964,
    "lqip": "data:image/webp;base64,UklGRq4AAABXRUJQVlA4IKIAAADwBACdASoRABgAPwl4sFOrpyQiqAqpcCEJQBhWZfg0eLNkCP6FoU/06W0GrSoe4AAA/e972iGVlMtzbBQxut36dbxr3w4T9nlA10DCsTW3FIhtCOjkGKVnTHEkjZfjxHtkDBg1N7mRL0FB5QUHlRbqqbvJmhTBhL/jDYHISRHzAC3ov5lBEHEyQo35DUfZsjzKJX60h27JJtP1NlV6bcAAAAA=",
    "preview": "assets/opt/2_b826fb1b_91d403c0-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/2_b826fb1b_91d403c0-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/2_b826fb1b_91d403c0-960w.webp"
      },
      {
        "width": 1600,
        "path": "assets/opt/2_b826fb1b_91d403c0-1600w.webp"
      },
      {
        "width": 2200,
        "path": "assets/opt/2_b826fb1b_91d403c0-2200w.webp"
      }
    ]
  },
  "assets/aistudio/____60210af4.png": {
    "width": 7680,
    "height": 4320,
    "lqip": "data:image/webp;base64,UklGRngAAABXRUJQVlA4WAoAAAAQAAAAFwAADQAAQUxQSBIAAAARD9D/iAgIBAjO9SuI6H9KLBJWUDggQAAAALADAJ0BKhgADgA/CW6vT6umJCIwCAFwIQlnAMM0LQt8IOgoWYIAAP7vWhaR5RuR8UFupavhF3npCbz/lStNuAA=",
    "preview": "assets/opt/60210af4_87950bdb-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/60210af4_87950bdb-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/60210af4_87950bdb-960w.webp"
      },
      {
        "width": 1600,
        "path": "assets/opt/60210af4_87950bdb-1600w.webp"
      },
      {
        "width": 2200,
        "path": "assets/opt/60210af4_87950bdb-2200w.webp"
      }
    ]
  },
  "assets/aistudio/_____15871326.png": {
    "width": 932,
    "height": 699,
    "lqip": "data:image/webp;base64,UklGRsgAAABXRUJQVlA4WAoAAAAQAAAAFwAAEQAAQUxQSDEAAAARP6CQbQTIH3A690pERPpIUBNJUnSvkeOJkXBS0ID/eELiiP5PQAq8Slro+RslvQs+AFZQOCBwAAAA8AQAnQEqGAASAD8JeLNTK6ckoqgKqXAhCWcAvz2tAGSVR0kj7SfxEaQEjPgWBvmgAP4G37IEA/lUddwnUZgNaPlEOV7IYWSzpgxP/79sjeg1kukQhsTv3o95qL3m+BlJ+tJkDS/kXpoiUGigzdAAAA==",
    "preview": "assets/opt/15871326_0248faaf-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/15871326_0248faaf-480w.webp"
      },
      {
        "width": 932,
        "path": "assets/opt/15871326_0248faaf-932w.webp"
      }
    ]
  },
  "assets/aistudio/_____8e17fbbe.png": {
    "width": 1736,
    "height": 994,
    "lqip": "data:image/webp;base64,UklGRnwAAABXRUJQVlA4WAoAAAAQAAAAFwAADQAAQUxQSBkAAAARD6AQQADE37nRiIgYCAQIzvUriOh/SiwSAFZQOCA8AAAAEAMAnQEqGAAOAD8Jbq9Pq6YkIjAIAXAhCWcAAHrXEO4gAP7ur539AUYexr7FYdyJQF+Hw3tP7LpTwAAA",
    "preview": "assets/opt/8e17fbbe_385a9ba5-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/8e17fbbe_385a9ba5-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/8e17fbbe_385a9ba5-960w.webp"
      },
      {
        "width": 1736,
        "path": "assets/opt/8e17fbbe_385a9ba5-1736w.webp"
      }
    ]
  },
  "assets/aistudio/______51474a8f.png": {
    "width": 932,
    "height": 700,
    "lqip": "data:image/webp;base64,UklGRtgAAABXRUJQVlA4WAoAAAAQAAAAFwAAEQAAQUxQSBMAAAARD/Do8IgIIRAgONevIKL/KbFLAFZQOCCeAAAA0AQAnQEqGAASAD8JcLFQK6YkoqgNUXAhCWcAnQQIAKOrMahUlJowBlpEMT9cKAAA/r5n3Zky6qytFsaCpk8HH1VrdlspPCxHhvS8U50d+cmWExsLK0tDeLIbGr/tsxwdKeNErR7itrlk0dKA8PSlRDEGVER1RGnfehbIpeeoMYuH2/ELmbNyh7h4B7q9kXZZQF4DSGKBZLx6qZuYAAA=",
    "preview": "assets/opt/51474a8f_919f0339-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/51474a8f_919f0339-480w.webp"
      },
      {
        "width": 932,
        "path": "assets/opt/51474a8f_919f0339-932w.webp"
      }
    ]
  },
  "assets/aistudio/______6779f478.png": {
    "width": 1716,
    "height": 720,
    "lqip": "data:image/webp;base64,UklGRhwBAABXRUJQVlA4WAoAAAAQAAAAFwAACQAAQUxQSHoAAAARX6C2jSQ1d/FFDM8QEQEW26o+4W5wUm3bszxfg/db/h9MNxWOBvMN8EVArQQrwedRj8a99YAMEf0PL4XkFADgZFdrnXx5KX939/t9vFmtug5olstlfJO8BTmZ2fpjZi9gpqr5R7z3bq+qKy+F5FS8d/DYns/nces9AFZQOCB8AAAAsAMAnQEqGAAKAD8Jbq9Pq6YkIjAIAXAhCWcAwNwWYvxAgREBwAAA/mCjvTDcPYEh2/1xZRy7rWI1+dLWhKAA1edFVZVGgSrVnmvKG/BC6OZUCP3RuyijQvj0nf7BsbL9EBb7ZgfKzb0Y8Aa7VgV8bYDjMwV6ciOYt/q4AA==",
    "preview": "assets/opt/6779f478_0ae7c44a-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/6779f478_0ae7c44a-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/6779f478_0ae7c44a-960w.webp"
      },
      {
        "width": 1716,
        "path": "assets/opt/6779f478_0ae7c44a-1716w.webp"
      }
    ]
  },
  "assets/aistudio/______84b28fb7.png": {
    "width": 1059,
    "height": 505,
    "lqip": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAQBACdASoYAAsAPwlwr1ArpiQisAgBcCEJbACdACFk8mnq30X/KnRG0AD+xu0Gp0fmsnch/BpBQLGCw+2U7sGTHorOyeSEEDrW/ShwzhrCZfDqGV8onTsIWBafWBLY/qGDhN6bo5NqSMjgCj4AAA==",
    "preview": "assets/opt/84b28fb7_346a6683-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/84b28fb7_346a6683-480w.webp"
      },
      {
        "width": 1059,
        "path": "assets/opt/84b28fb7_346a6683-1059w.webp"
      }
    ]
  },
  "assets/aistudio/_______36ae5e3d.png": {
    "width": 2380,
    "height": 3368,
    "lqip": "data:image/webp;base64,UklGRsIAAABXRUJQVlA4ILYAAADwBACdASoRABgAPwl4slMrpyQkKAqpcCEJbACdMoABl3KMoGwFJrt8Zuk52+9NTIAA/tDaFtEQawfV2V/0ZGIjgROcHda9UKy9fd3nTg0PSt2iFitWJvdRd8NvCcwv95AAuc4bYeK97W5CZ0KWxtQdEwISJRmXvASucmeUQTZBullEu+NKvWzo3j+aoV2NdABu0xV0iklBY8QBvr7+rItQVkxba67uwA6wESE5h6eph+TF4wAAAA==",
    "preview": "assets/opt/36ae5e3d_6ebd1286-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/36ae5e3d_6ebd1286-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/36ae5e3d_6ebd1286-960w.webp"
      },
      {
        "width": 1600,
        "path": "assets/opt/36ae5e3d_6ebd1286-1600w.webp"
      },
      {
        "width": 2200,
        "path": "assets/opt/36ae5e3d_6ebd1286-2200w.webp"
      }
    ]
  },
  "assets/aistudio/_____aa619a0d.png": {
    "width": 1608,
    "height": 676,
    "lqip": "data:image/webp;base64,UklGRvIAAABXRUJQVlA4WAoAAAAQAAAAFwAACQAAQUxQSG8AAAARX6CobSM21l8B9PaIiEDUd/I2XmDQWlsVaPBjA0YC/WYFLfAM4IggEXxFsIAjgfOv92mGiP6rTduA0ZZyyRxjbIys27ZNj6pe3r2qepKy+GOFVACCkSWl1PLFAECg4KTr+77+XMidcz68I3ThOgAAVlA4IFwAAADQAwCdASoYAAoAPwlurk+rpiQiMAgBcCEJZwDCgCIKdG3QyfyyXEgA/uOD2rFCKL2uQ5zikFLr8rujSG8YAcjeIY4DoV3W8ehCTjmk3yBc4BfVwC4UGwJuwMAAAA==",
    "preview": "assets/opt/aa619a0d_679fed10-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/aa619a0d_679fed10-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/aa619a0d_679fed10-960w.webp"
      },
      {
        "width": 1608,
        "path": "assets/opt/aa619a0d_679fed10-1608w.webp"
      }
    ]
  },
  "assets/aistudio/image_00331e1f.png": {
    "width": 1184,
    "height": 724,
    "lqip": "data:image/webp;base64,UklGRqwAAABXRUJQVlA4WAoAAAAQAAAAFwAADgAAQUxQSBMAAAARD3D//4iIIBZM8pfeH0FE/7MRAFZQOCByAAAAsAMAnQEqGAAPAD8Jbq5Pq6YkIjAIAXAhCUAVgAR9qjNV9o/wgAAA/sdzXc+aAiZVR5kIBkwpkrBTk8rDU6qfBZ19SwSXh0Iif9/QfCNizBWVnlfGMgTEvnhGB8OTAu9pug7voIJQLL2EY9aeyHxE6AAA",
    "preview": "assets/opt/image_00331e1f_859b301e-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/image_00331e1f_859b301e-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/image_00331e1f_859b301e-960w.webp"
      },
      {
        "width": 1184,
        "path": "assets/opt/image_00331e1f_859b301e-1184w.webp"
      }
    ]
  },
  "assets/aistudio/image_0ba4fd56.png": {
    "width": 1438,
    "height": 746,
    "lqip": "data:image/webp;base64,UklGRnIAAABXRUJQVlA4WAoAAAAQAAAAFwAACwAAQUxQSBkAAAARF3D//4iIwSDbSEU7iaE99QtE9D/Afqs6AFZQOCAyAAAAsAIAnQEqGAAMAD8Jbq9Pq6YkIjAIAXAhCWkAAHsgAP7vsU2WZo4xZK9glzpSLBSjAAA=",
    "preview": "assets/opt/image_0ba4fd56_d8784fe1-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/image_0ba4fd56_d8784fe1-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/image_0ba4fd56_d8784fe1-960w.webp"
      },
      {
        "width": 1438,
        "path": "assets/opt/image_0ba4fd56_d8784fe1-1438w.webp"
      }
    ]
  },
  "assets/aistudio/image_5b68c5fa.png": {
    "width": 1190,
    "height": 730,
    "lqip": "data:image/webp;base64,UklGRqwAAABXRUJQVlA4WAoAAAAQAAAAFwAADgAAQUxQSBIAAAARD3D//4iIIBBIQp9/goj+B51WUDggdAAAAHAEAJ0BKhgADwA/CW6vT6umJCIwCAFwIQlsAJ0ygAMo+XVd3vWo2ESsI+dgAPxdYM7Z6e1BdLeeeAVoGky82AKTiihK1soAO7LBTCAn3t7Kx014NLQjeuZvsszopvHtzjqkIxJjpNT2ow4zfj1kmyFoAAAA",
    "preview": "assets/opt/image_5b68c5fa_1c6f2cc6-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/image_5b68c5fa_1c6f2cc6-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/image_5b68c5fa_1c6f2cc6-960w.webp"
      },
      {
        "width": 1190,
        "path": "assets/opt/image_5b68c5fa_1c6f2cc6-1190w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-context-action_6bbfc11c.png": {
    "width": 1208,
    "height": 2433,
    "lqip": "data:image/webp;base64,UklGRsgAAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSDUAAAARN6CobSOGP88+C2DdoBER8dXiCUWRJDVN+p8EJCAJ/0KygYj+T0CFCcaxbj9AB7E0/mowAQBWUDggbAAAAHADAJ0BKgwAGAA/CW6uT6umJCIwCAFwIQlAF2AEOoeGppJ4oAD+t2wxz8jxebSVYTvwIAi0m6ZeQ6+nSWEXvehq2wVt2sJYPW+SGPKGbAFfeDTqhrI3AwPCEMyd81R7qTH0IIyoibJ1DFmYAA==",
    "preview": "assets/opt/mesee-context-action_6bbfc11c_0d866c79-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-context-action_6bbfc11c_0d866c79-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-context-action_6bbfc11c_0d866c79-960w.webp"
      },
      {
        "width": 1208,
        "path": "assets/opt/mesee-context-action_6bbfc11c_0d866c79-1208w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-context-widget_6dd7f665.png": {
    "width": 1448,
    "height": 2832,
    "lqip": "data:image/webp;base64,UklGRuoAAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSHQAAAARX6CgbRs2VAj7fxERqKeZyqQzOK217U2+f4NU35vOBBmBkrYAzYFE/hYXF2znZQPe8egbRPQ/vMIWEY2ViBy4U9/WQ6dEylldVXZP8pY+928awJCWVVVV9oszvgDbePMg72lPkvm/GgCy0Ww2m7lGEASBAlZQOCBQAAAAUAMAnQEqDAAYAD8JcK9QK6YkIrAIAXAhCWcAxNgekD/k98AA/usjy3McvQFZvL1OHNmBXRSTIxIqbXMdkkriA/5vI7C5Ojyh0jm3yIANQAA=",
    "preview": "assets/opt/mesee-context-widget_6dd7f665_89519f95-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-context-widget_6dd7f665_89519f95-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-context-widget_6dd7f665_89519f95-960w.webp"
      },
      {
        "width": 1448,
        "path": "assets/opt/mesee-context-widget_6dd7f665_89519f95-1448w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-delegated-task1_974469e7.png": {
    "width": 1223,
    "height": 2463,
    "lqip": "data:image/webp;base64,UklGRsAAAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSDcAAAARP6CgbRuGP8rS+BuNiIinLy6gJpKkqCNiJCABCUhACv7j/xEQ0f85CNBA3VZA7E2TQQL1BwEaAFZQOCBiAAAAEAQAnQEqDAAYAD8Jbq9Pq6YkIjAIAXAhCWQAsOwbmDQ/0eNzzY12oAAA/sv18v6xepT3mEY1+Yhalz7MvQTu+5zXz4eRzt1uM3jCY6nI3tGB6GLk3XpYQjjFFi+wE+KIAAA=",
    "preview": "assets/opt/mesee-delegated-task1_974469e7_45e6f4fa-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-delegated-task1_974469e7_45e6f4fa-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-delegated-task1_974469e7_45e6f4fa-960w.webp"
      },
      {
        "width": 1223,
        "path": "assets/opt/mesee-delegated-task1_974469e7_45e6f4fa-1223w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-delegated-task2_2626944b.png": {
    "width": 1250,
    "height": 2463,
    "lqip": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSDcAAAARL6CobSOGP8Zy6Ov2pBER8Uw5QFUkq82j/UdCJCABCfi3k14ERPQ/DABSWmx7V6be1Wn8YC0BAFZQOCBeAAAA8AMAnQEqDAAYAD8Jbq5Pq6YkIjAIAXAhCWQAnTKAA09aVllXmZKnoAD+BfhbdhET/BdxqsOlOlKY1/KXQpoT/VkjVBGk4ptN8nq+eJav6T2dULQ3ZlyoeDH5sIbAAA==",
    "preview": "assets/opt/mesee-delegated-task2_2626944b_cf742447-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-delegated-task2_2626944b_cf742447-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-delegated-task2_2626944b_cf742447-960w.webp"
      },
      {
        "width": 1250,
        "path": "assets/opt/mesee-delegated-task2_2626944b_cf742447-1250w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-delegated-task3_bb277c15.png": {
    "width": 1222,
    "height": 2462,
    "lqip": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSDwAAAARV6CQbQTIX/Mwdp9GRMQP8/0IqiJbqc4vLYhABCIYwQhEsApdfWuAiP6HACQAsdG62um0dN5ZFz8IQAJWUDggXAAAADAEAJ0BKgwAGAA/CW6wUCumJKKwCAFwIQloAJ0yhHWwKb3fL5jN5FC04AD9mHi7DBhAhZOWppAyYBKLMd8S6P+CXF8k/H6GILBFgAbKzfOvcw81hgLN+LIU7AAA",
    "preview": "assets/opt/mesee-delegated-task3_bb277c15_b6b318c9-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-delegated-task3_bb277c15_b6b318c9-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-delegated-task3_bb277c15_b6b318c9-960w.webp"
      },
      {
        "width": 1222,
        "path": "assets/opt/mesee-delegated-task3_bb277c15_b6b318c9-1222w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-delegated-task4_42a17f98.png": {
    "width": 1222,
    "height": 2462,
    "lqip": "data:image/webp;base64,UklGRrYAAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSDwAAAARV6CQbQTIX/Mwdp9GRMQP8/0IqiJbqc4vLYhABCIYwQhEsApdfWuAiP6HACQAsdG62um0dN5ZFz8IQAJWUDggVAAAAPADAJ0BKgwAGAA/CW6uT6umJCIwCAFwIQliAJ0ygANNYfqnFPS9/WgA/gXPL9o6MCHuTcQc/S1ZX8Dk1cyzc5TLJ+RmetavkwKtitiq19I7bKAAAA==",
    "preview": "assets/opt/mesee-delegated-task4_42a17f98_1a73326b-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-delegated-task4_42a17f98_1a73326b-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-delegated-task4_42a17f98_1a73326b-960w.webp"
      },
      {
        "width": 1222,
        "path": "assets/opt/mesee-delegated-task4_42a17f98_1a73326b-1222w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-memory-board_f28ead62.png": {
    "width": 1227,
    "height": 2471,
    "lqip": "data:image/webp;base64,UklGRtoAAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSDcAAAARN6CobRuIP9C+iuDcaEREvFU8oSiSpGaO8D8JSFhJ598GGQxE9H8CCkDQ61gbrPtAA1/SX7ULAFZQOCB8AAAAsAMAnQEqDAAYAD8Jbq9Pq6YkIjAIAXAhCWoAnQAiBrTVmLMyvAAA/pec1/oK9sWkXgXJOUf+oKqxo+g101ne8EX9L5ZnM0qw6PSpgTzWgPg7MV6VD9bkrQFuxfcGthHtSSc7TyhhGjCtG6TYApMApK0KLa9yKtSpKcgAAA==",
    "preview": "assets/opt/mesee-memory-board_f28ead62_afcba74b-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-memory-board_f28ead62_afcba74b-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-memory-board_f28ead62_afcba74b-960w.webp"
      },
      {
        "width": 1227,
        "path": "assets/opt/mesee-memory-board_f28ead62_afcba74b-1227w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-memory-recall_43292464.png": {
    "width": 1227,
    "height": 2471,
    "lqip": "data:image/webp;base64,UklGRuAAAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSDcAAAARN6CobRuIP9C+iuDcaEREvFU8oSiSpGaO8D8JSFhJ598GGQxE9H8CCkDQ61gbrPtAA1/SX7ULAFZQOCCCAAAAEAQAnQEqDAAYAD8Jbq9Pq6YkIjAIAXAhCWoAnQAiAoURV4g1Alpzm1AA/snjz5a27kIzu6pGUC6eq26l9WHqE4S88PxnJ6uA3rFGrRKgnK216KyJHwAMCa5AAd+llx3ydO/OGGHhQEfeV69v1Jth6R1t2xlGi2K9dSkLdR+WHIJgAA==",
    "preview": "assets/opt/mesee-memory-recall_43292464_9feec0e4-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-memory-recall_43292464_9feec0e4-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-memory-recall_43292464_9feec0e4-960w.webp"
      },
      {
        "width": 1227,
        "path": "assets/opt/mesee-memory-recall_43292464_9feec0e4-1227w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-task-add_961fc000.png": {
    "width": 1208,
    "height": 2433,
    "lqip": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSDUAAAARN6CobSOGP88+C2DdoBER8dXiCUWRJDVN+p8EJCAJ/0KygYj+T0CFCcaxbj9AB7E0/mowAQBWUDggYAAAAJADAJ0BKgwAGAA/CXCvT6umpCIwCAFwIQlnAABbh7O8+wqFh3gA/mph1/3Jms+Rasng7Yz8oIHcLAci0D7/Nye8Q6hxJ6xaYXW5mN3pQsyDJEjkDoRtXQdG5Kopdhn+AA==",
    "preview": "assets/opt/mesee-task-add_961fc000_6b107756-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-task-add_961fc000_6b107756-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-task-add_961fc000_6b107756-960w.webp"
      },
      {
        "width": 1208,
        "path": "assets/opt/mesee-task-add_961fc000_6b107756-1208w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-task-detect_40230906.png": {
    "width": 2272,
    "height": 2433,
    "lqip": "data:image/webp;base64,UklGRhwBAABXRUJQVlA4WAoAAAAQAAAAFQAAFwAAQUxQSGoAAAARX6C2jSQ1dzlmfPcQEQGl3zCtLl+4rW1biaADl/hn1ESmTRC6pJ47BegtD59pIKL/atu2YZi+5owNADTqCBycf0lfcnTbtoWzGYB6PtppmpRzc6Mokm6Ps+b7kdV1LZ8xhBD6by+7ezoFVlA4IIwAAADwAwCdASoWABgAPwl0tVKrpqUiqAqpcCEJZQDO7BEKE7SB9nlef4oAAP63X7KSNH1q/frZBGe7C/cPe/V+DolQUh5qpQATss3vND2lKO/+5mVaTgQVZv0P5sw/mKRj7g0DuCuNl0NXDPurRxJm12dwagUsLeOsyra7EzLP3FCynSx7CvmeXwJwlgAAAA==",
    "preview": "assets/opt/mesee-task-detect_40230906_4a6ee707-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-task-detect_40230906_4a6ee707-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-task-detect_40230906_4a6ee707-960w.webp"
      },
      {
        "width": 1600,
        "path": "assets/opt/mesee-task-detect_40230906_4a6ee707-1600w.webp"
      },
      {
        "width": 2200,
        "path": "assets/opt/mesee-task-detect_40230906_4a6ee707-2200w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-task-edit_321ac8b1.png": {
    "width": 2020,
    "height": 2862,
    "lqip": "data:image/webp;base64,UklGRlABAABXRUJQVlA4WAoAAAAQAAAAEAAAFwAAQUxQSKgAAAARX6CmbSM4WQLP2t7ddhERmLinb4aAW9u2qmrjhPc8LHbJXEL3JpzcbwPIJSV7lHCIv57ysBYi+j8BeHOnk1pb5MCv9ERcwJP7K3k4XcrGOAGQRUQAJsYYE9loz1VEZPQt/o++Xk2X7mcA3lgxM2cBqEKxWHQByGmtdQ3AmJl5SOSo27Z9CQIYM/ONiBwqFivE8UjkUORoOFSplSi2XQe3sqJWLOZoOABWUDggggAAAPAEAJ0BKhEAGAA/CXSvUaumpCKwGAgBcCEJQBgASAADaOaKYi8gXKQQYOsQFyrcAAD+7UCf5HAq7gIihcs0o/3cESBHWoOzb1IQUV1LIRgqB7BN0J2/cZ3ycbV4+Ti16LeXgCuJ6EDZN6Rx0orwMZXDtqETStg33d07zCIhVX8fAAA=",
    "preview": "assets/opt/mesee-task-edit_321ac8b1_6748e278-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-task-edit_321ac8b1_6748e278-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-task-edit_321ac8b1_6748e278-960w.webp"
      },
      {
        "width": 1600,
        "path": "assets/opt/mesee-task-edit_321ac8b1_6748e278-1600w.webp"
      },
      {
        "width": 2020,
        "path": "assets/opt/mesee-task-edit_321ac8b1_6748e278-2020w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-timed-reminder-call_5c3b4986.png": {
    "width": 1208,
    "height": 2433,
    "lqip": "data:image/webp;base64,UklGRqoAAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSCgAAAARP6CobRuIP89+dxIwjYgIfBQYiSRlQ0APMhGB/u41PqL/UbAy3zsHVlA4IFwAAADwAwCdASoMABgAPwlwr0+rpqQiMAgBcCEJYgCdACHpQLsYa66A1ScAAOHaLhx8uTFINT0TiAu4pBNdroVSNCyWD+HKgSf0284cv9XH1qmPqNm+Cvlc8UtcIbSAAA==",
    "preview": "assets/opt/mesee-timed-reminder-call_5c3b49_5d154ff5-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-timed-reminder-call_5c3b49_5d154ff5-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-timed-reminder-call_5c3b49_5d154ff5-960w.webp"
      },
      {
        "width": 1208,
        "path": "assets/opt/mesee-timed-reminder-call_5c3b49_5d154ff5-1208w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-timed-reminder1_70e24df0.png": {
    "width": 1208,
    "height": 2433,
    "lqip": "data:image/webp;base64,UklGRsAAAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSDUAAAARN6CobSOGP88+C2DdoBER8dXiCUWRJDVN+p8EJCAJ/0KygYj+T0CFCcaxbj9AB7E0/mowAQBWUDggZAAAABAEAJ0BKgwAGAA/CW6uT6umJCIwCAFwIQlmAJ0AIH1gg+rt0Tg2ayQAAP7L9e+GfpTv8iTCtshYqXBzU5vF4caiM7pPwSW2Xxe5QK1j7ci8y4ryHQAxX6pIXlX63bGGfoiAAAA=",
    "preview": "assets/opt/mesee-timed-reminder1_70e24df0_d3a6be16-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-timed-reminder1_70e24df0_d3a6be16-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-timed-reminder1_70e24df0_d3a6be16-960w.webp"
      },
      {
        "width": 1208,
        "path": "assets/opt/mesee-timed-reminder1_70e24df0_d3a6be16-1208w.webp"
      }
    ]
  },
  "assets/aistudio/mesee-timed-reminder2_ec2b2714.png": {
    "width": 1208,
    "height": 2433,
    "lqip": "data:image/webp;base64,UklGRrgAAABXRUJQVlA4WAoAAAAQAAAACwAAFwAAQUxQSDUAAAARN6CobSOGP88+C2DdoBER8dXiCUWRJDVN+p8EJCAJ/0KygYj+T0CFCcaxbj9AB7E0/mowAQBWUDggXAAAAPADAJ0BKgwAGAA/CW6vT6umJCIwCAFwIQlkAJ0ygANJgUk6DGVIoAAA/rdtDYTDBuYKb2mrK3ZARRuRZ983+1F7MY5kywmtszaK7DyzO0ap17UbnSfrJUq+9rAA",
    "preview": "assets/opt/mesee-timed-reminder2_ec2b2714_0ca9c67f-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee-timed-reminder2_ec2b2714_0ca9c67f-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee-timed-reminder2_ec2b2714_0ca9c67f-960w.webp"
      },
      {
        "width": 1208,
        "path": "assets/opt/mesee-timed-reminder2_ec2b2714_0ca9c67f-1208w.webp"
      }
    ]
  },
  "assets/aistudio/popbox____b906b97a.png": {
    "width": 1120,
    "height": 851,
    "lqip": "data:image/webp;base64,UklGRnYBAABXRUJQVlA4WAoAAAAQAAAAFwAAEQAAQUxQSIcAAAARX6CgbRs2VAz7fxER8HAT9W8nOLG1bVHeGTS6tZFG0kTyRHRJrpnECmAiDjvgX8H83/b+/1tDRP8nAHWxG3aqrhOPJ1EnIhL/7+dyVSl/KDI8FKXuzDrCYnRZNVi+rsDKW0/S5+Y+Ixq7McIond4qYQKx0uoticiD0l69Jc1UgN175XSAbQIAVlA4IMgAAACQBQCdASoYABIAPwl2tVKrpyUiqAqpcCEJbACC8UHFAkCEUAAHp7Wnxp1A2LnS8vlD93IXAAD+nuqkKCM812+VYNj90VW1KBYx0iXkJe6PF/UjqDdjtAolqgKePUdUNBBe0ULrzFX5EMjbJFBmS3v9OiMB3KpjjcmggLDaFL5vRzW7PL9BPqsEoG/iK7fMlarBS2OfRU8iNvDZnxiYROoX430oykULyn2FvNdL961o7grASc+K5V8kNvbDnpplSRDRJcwppNQAAA==",
    "preview": "assets/opt/popbox____b906b97a_d9120509-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/popbox____b906b97a_d9120509-480w.webp"
      },
      {
        "width": 1120,
        "path": "assets/opt/popbox____b906b97a_d9120509-1120w.webp"
      }
    ]
  },
  "assets/aistudio/workspace-agent-investigation_a12f57df.jpeg": {
    "width": 2538,
    "height": 1311,
    "lqip": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADQAwCdASoYAAwAPwlwr1ArpiQisAgBcCEJaQDDNCG8Bwsl1FxuNgAA/umQBODYAFV6TCzbC3vCL8jVJCZjEGb+kciF1oZFNbhjh1pGfEAAAA==",
    "preview": "assets/opt/workspace-agent-investigation_a1_d5333139-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/workspace-agent-investigation_a1_d5333139-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/workspace-agent-investigation_a1_d5333139-960w.webp"
      },
      {
        "width": 1600,
        "path": "assets/opt/workspace-agent-investigation_a1_d5333139-1600w.webp"
      },
      {
        "width": 2200,
        "path": "assets/opt/workspace-agent-investigation_a1_d5333139-2200w.webp"
      }
    ]
  },
  "assets/mesee/mesee_showcase_board.png": {
    "width": 1920,
    "height": 1080,
    "lqip": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADwAwCdASoYAA4APwlurk+rpiQiMAgBcCEJbACdMoACXAhd71xCoO6AAPtEiAezTTJKeOk5ufMiEnLB/pfeFV7+vMZU2wOz9e+1YkAT5cxFFAsgs6dzNzbpLoOv8/y3tUPliIgvOxu0lKZ/RjE+6X6LgHzOcNd1SdzaA2ORc3v3kfe7RtHbYkxMAAA=",
    "preview": "assets/opt/mesee_showcase_board_c3df9b73-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/mesee_showcase_board_c3df9b73-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/mesee_showcase_board_c3df9b73-960w.webp"
      },
      {
        "width": 1600,
        "path": "assets/opt/mesee_showcase_board_c3df9b73-1600w.webp"
      },
      {
        "width": 1920,
        "path": "assets/opt/mesee_showcase_board_c3df9b73-1920w.webp"
      }
    ]
  },
  "assets/resonance/resonance_manual_sliders_clean.png": {
    "width": 1280,
    "height": 599,
    "lqip": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAACQAwCdASoYAAsAPwlur0+rpiQiMAgBcCEJZwCuHCP85jvvh16AAP7niK6nUbjr0nC1u1z/KyP5H/45L5d9EHI65QZixc0t6wucqie4hdkoAA==",
    "preview": "assets/opt/resonance_manual_sliders_clean_2a629d87-lq.webp",
    "variants": [
      {
        "width": 480,
        "path": "assets/opt/resonance_manual_sliders_clean_2a629d87-480w.webp"
      },
      {
        "width": 960,
        "path": "assets/opt/resonance_manual_sliders_clean_2a629d87-960w.webp"
      },
      {
        "width": 1280,
        "path": "assets/opt/resonance_manual_sliders_clean_2a629d87-1280w.webp"
      }
    ]
  }
};

export const SRC_IMAGE_MANIFEST: Record<string, SrcImageProgressiveMeta> = {
  "thesis_research_concept_1795349826933": {
    "width": 1200,
    "height": 896,
    "lqip": "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAAAQAwCdASoYABIAPwl6sFOvp6QiqAqp8CEJaQDFyBk40qAA/u9wQxxP6EPB7q9vm9AAAA==",
    "preview": "assets/opt/src_thesis_research_concept_1795349826933-lq.webp"
  },
  "learning_overlay_browser_1791702809534": {
    "width": 1200,
    "height": 896,
    "lqip": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAABQBACdASoYABIAPwl6s1Orp6SiqAqpcCEJaQAALnabBLJjqAQHfSuwf9IAAP7rb3tvRNv6l3cQQDNsjOnkM4fSOXASaOnBuv82s3dEqgu0lRFTSA5lUtw+fKzzhAAA",
    "preview": "assets/opt/src_learning_overlay_browser_1791702809534-lq.webp"
  },
  "lifelog_overview_diagram": {
    "width": 2800,
    "height": 1773,
    "lqip": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAAAQBACdASoYAA8APwlurk+rpiQiMAgBcCEJQBbZBDdCZdLRb/3qJeMGgAD+3pv9x2BgJzRwotCciKat5TB87XNlG7AK5j7v8yHHPrluKTgIwYrdN4Rk01Gz3fITHXN7MNgPmOHkhLiLEAqOvbI6E1X11o4xsDzZXcEAAA==",
    "preview": "assets/opt/src_lifelog_overview_diagram-lq.webp"
  },
  "doctor_web_task_setup": {
    "width": 1440,
    "height": 750,
    "lqip": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4WAoAAAAQAAAAFwAADAAAQUxQSBkAAAARF3D//4iIwSDbSEU7iaG99QNE9D/APlR1AFZQOCA0AAAAsAIAnQEqGAANAD8Jbq9QK6YkIrAIAXAhCWcAAHsgAP7v0Mb1a7ZbTXQfTIaWn49yeh/gAA==",
    "preview": "assets/opt/src_doctor_web_task_setup-lq.webp"
  },
  "doctor_web_processing_materials": {
    "width": 1434,
    "height": 738,
    "lqip": "data:image/webp;base64,UklGRpAAAABXRUJQVlA4WAoAAAAQAAAAFwAACwAAQUxQSBEAAAARD9D/iAgIBJLQ558gov9BAwBWUDggWAAAAPADAJ0BKhgADAA/CW6uT6umJCIwCAFwIQlnAAEdoAw3+clYjNpEk8AA/vwy1ZeK3ZtA/XrM170SBMvrKFIcX+KgIUtk7pNfeVlp6jBMRhyVamARSg40AAA=",
    "preview": "assets/opt/src_doctor_web_processing_materials-lq.webp"
  },
  "doctor_web_processing_entity": {
    "width": 1440,
    "height": 746,
    "lqip": "data:image/webp;base64,UklGRqIAAABXRUJQVlA4WAoAAAAQAAAAFwAACwAAQUxQSBkAAAARF3D//4iIwSDbSEU7iaE99QtE9D/Afqs6AFZQOCBiAAAA0AMAnQEqGAAMAD8JcrBQK6ckorAIAXAhCWkAAFvqsjJcO+68JjAAAP7qfd1Zcy55I3v9dcw8UYyDunM9Ph7/PA+rXD2qZQ7ftKqHyyII9nSCyOdEn3P0qFSWW+2sBS8gQAA=",
    "preview": "assets/opt/src_doctor_web_processing_entity-lq.webp"
  },
  "doctor_web_recall_report": {
    "width": 1430,
    "height": 736,
    "lqip": "data:image/webp;base64,UklGRmgAAABXRUJQVlA4WAoAAAAQAAAAFwAACwAAQUxQSBIAAAARD9D/iAiIBZP8pXdnENH/7ANWUDggMAAAABADAJ0BKhgADAA/CW6wUCumJKKwCAFwIQlpAAB60KmkAAD+7/er3kqCPZnNZjZAAA==",
    "preview": "assets/opt/src_doctor_web_recall_report-lq.webp"
  },
  "unity_stage1_theme_select": {
    "width": 2000,
    "height": 1397,
    "lqip": "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABQBACdASoYABEAPwl4tFKrpyUiqAqpcCEJQBibAhvR5LUcxV7geYTY6uPAAP7qn9jC9ksaOmGGmE2gH13POAOTnPBUls+lBZOOoeUcBIECOL6aFuhgZg+oSsGRh2RSW+JtLY1NJ9irjiHUKDbtqrq/oHT9G4AAAAA=",
    "preview": "assets/opt/src_unity_stage1_theme_select-lq.webp"
  },
  "unity_stage1_theme_hint": {
    "width": 2000,
    "height": 1397,
    "lqip": "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABQBACdASoYABEAPwl2tlKrpyUiqAqpcCEJQBhQAeXcdoXb+D8xVH/EieYAAP7DpganalqaweTuQFWsqh3s4fSBXp8PelhZ4vU8npplU2StgabUoyeP6dpZIGqT9NIK/lbW58w84clVKlsQJZEuwPFm3iErAzbMAAA=",
    "preview": "assets/opt/src_unity_stage1_theme_hint-lq.webp"
  },
  "unity_stage1_theme_correct": {
    "width": 2000,
    "height": 1397,
    "lqip": "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAAAQBACdASoYABEAPwl2tFMrpyUiqAqpcCEJQBgbgYncMs+Et6sBJDooAAD+6p/r3JeyqtW3qUIZAyUK4umXpuI8RynfWwbOj4KnPk9RPeG1IiAmjQlrVwofV1FFVY/DNzJnyXwQDLvkUNAA",
    "preview": "assets/opt/src_unity_stage1_theme_correct-lq.webp"
  },
  "unity_stage2_episode_action": {
    "width": 2000,
    "height": 1397,
    "lqip": "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAACQBACdASoYABEAPwl4slMrpySiqAqpcCEJQBbZAiN5sSUQ5MA7Ol2Uz9AliAAA/uqO+QOePA4bE4HWCapVCzhePPuQ5O23BdN0Cd7lgQI36eEgHvLInTJW0CLkb8vhEcar3IPnCChZSQZxZCqlOI/Mn6fLsdxCzux9333QLEv4OyHyKkY4DgZCs4NFijALNlxuK043GsAVrvgaUAAAAA==",
    "preview": "assets/opt/src_unity_stage2_episode_action-lq.webp"
  },
  "unity_stage2_episode_toggle": {
    "width": 2000,
    "height": 1397,
    "lqip": "data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAAAQBQCdASoYABEAPwl8tVSrp6SjKAgBcCEJZAC7ABET7d+cJXaQMZrGsB4fT0rnM8bYAP7qjvkDnjwOGxOB0Yl/guy3y/f6aaXiyapwqSDq1hrqt1JyHvQPXv1TOc9OXrmrH7mVFQ/d/XozPgoRE0NF5/JUZXWm+bpbUIsJNPNdfNEXxKN+1oP4XiAiJHLwqe5kiK0KTiyzEFN0XiCDjrYhersN7xA6m+TRAzmAAAA=",
    "preview": "assets/opt/src_unity_stage2_episode_toggle-lq.webp"
  },
  "unity_stage2_episode_hint": {
    "width": 2000,
    "height": 1397,
    "lqip": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAAAwBACdASoYABEAPwl6sVOrp6QoKAqpcCEJQBWAAjZf5PY0fqhKEZtfzAQA/hUl94k/Wuf2RQDy4BX9+sKqTNnyQUV1L+TdkP3ZaS0iBr/0tvZbGI88xOUl1U8icGdC5emzFnFiZu9Uc9D7yqJ/TlOgqfNE6AyL2QHnb6mVM8l7udYmmAIuIZTAAAA=",
    "preview": "assets/opt/src_unity_stage2_episode_hint-lq.webp"
  },
  "unity_stage3_sequence_init": {
    "width": 2000,
    "height": 1397,
    "lqip": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAAAwBACdASoYABEAPwl8tVSrp6SjKAgBcCEJQBfJgQAUz9affuNtUFbU/LAA/uqO+P9cUJJWmMNwzWGLGPZUo86LJjY1a3cm0nuw0IHBV88LvxnOK7MtCM/weegKWqkTthC/45AgiY/198zPJFDPozgaeEW9AF760Xc718XL2JBzxnIQoLEg85AAAAA=",
    "preview": "assets/opt/src_unity_stage3_sequence_init-lq.webp"
  },
  "unity_stage3_sequence_progress": {
    "width": 2000,
    "height": 1397,
    "lqip": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAACQBACdASoYABEAPwl8tVSrp6SjKAgBcCEJYwDA3BEQPDuoQZ5gHMLV0IB41AAA/uqO+QOePA6po9O3+0W5yPEO/kaWLPE9cZydtc1RdaLvIRdDQk97YfNsREAEZYAXX09FultZvWMxsDBTrnuCaBOBEemhVQxJWMt9AO4S+xdHAAAA",
    "preview": "assets/opt/src_unity_stage3_sequence_progress-lq.webp"
  },
  "unity_stage4_item_select": {
    "width": 2000,
    "height": 1397,
    "lqip": "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAAAQBACdASoYABEAPwl4sVOrpyQiqAqpcCEJQBdgAhtedqKi5SDE2W1qgAD+6o76ghNN/PYVp5uzXB+2Q8e0PI8Y6QSMZ0fKtDMToU0Khbf2B0UBOAKo43EGS+v/aWEzEjkypbEgg0aE/4pO9QfRr1zC3OAHLlDE23STGvFa1R96rQ8QQFEvo8eK/UMAAA==",
    "preview": "assets/opt/src_unity_stage4_item_select-lq.webp"
  },
  "unity_stage4_item_confirm": {
    "width": 2000,
    "height": 1397,
    "lqip": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAABwBACdASoYABEAPwlssFKrpSQisBgIAXAhCUAXybWgGMYeccIUKjhKKgl0gAD+6ou8MMmKWvYuAoA2zPmWL0pzaHkaiFe7uTbtK2FPd8HdaugfZNDQ27p0zUXXpSUYr8ykHjeFOXjrsAq2QWjfMxIvDZTsmZmJtRIUo1RrZb+3gFUxb/wUcBgA",
    "preview": "assets/opt/src_unity_stage4_item_confirm-lq.webp"
  }
};
