/* =============================================================
   CONFIGURABLE PRODUCT DATABASE
   Edit PRODUCTS and FILTER_DEFS to customize the catalog.
   The questionnaire is now adaptive and only asks questions
   that still help narrow the remaining product set.
   ============================================================= */

const PRODUCTS = [
    {
        id: 'EXL10',
        name: 'EXL10',
        category: 'Canvas PLC/HMI',
        categoryKey: 'ocs',
        desc: 'All EXL10 control PLC units feature a built-in logic engine, operator interface, networking and I/O',
        image: '',
        icon: 'OCS',
        tags: ['10.4-inch', 'all-in-one'],
        partNumbers: [
            { Number: 'HE - EXV1E0',
                Price: 4022.00,
                Link: "#",
                Description: 'EXL10 Controller 10.4", no built in IO, dual Ethernet'
            },
            { Number: 'HE - EXV1E2',
                Price: 4118.00,
                Link: "#",
                Description: 'EXL10 Controller 10.4", 12 DC In, 6 Relay Out, 4 Analog In, (mA/V), dual Ethernet'
            },
            { Number: 'HE - EXV1E3',
                Price: 4164.00,
                Link: "#",
                Description: 'EXL10 Controller 10.4", 12 DC In, 12 DC Out, 2 Analog In, (mA/V), dual Ethernet'
            },
            { Number: 'HE - EXV1E4',
                Price: 4345.00,
                Link: "#",
                Description: 'EXL10 Controller 10.4", 24 DC In, 16 DC Out, 2 Analog In (mA/V), dual Ethernet'
            },
            { Number: 'HE - EXV1E5',
                Price: 4502.00,
                Link: "#",
                Description: 'EXL10 Controller 10.4", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out, dual Ethernet'
            },
            { Number: 'HE - EXV1E6',
                Price: 4669.00,
                Link: "#",
                Description: 'EXL10 Controller 10.4", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out, dual Ethernet'
            }
        ],
        filters: {
            type: ['ocs'],
            io: ['analog'],
            display: ['10.4in'],
            connectivity: ['can', 'ethernet'],
            environment: ['standard'],
            size: ['large'],
            industry: ['manufacturing', 'oem', 'other']
        },
        isNew: false,
        isFeatured: false,
        isMature: true,
        isEndOfLife: false,
        featuredScore: 52
    },
    {
        id: 'xl15plus',
        name: 'XL15Plus',
        category: 'Canvas PLC/HMI',
        categoryKey: 'ocs',
        desc: 'The 15" XL+ OCS is a high-performance all-in-one controller',
        image: '',
        icon: 'OCS',
        tags: ['15-inch', 'all-in-one'],
        partNumbers: [
            { Number: 'HE - XP7E0', Price: 7039.00, Link: "#", Description: 'XL15+ Controller 15", no built in IO, dual Ethernet' },
            { Number: 'HE - XP7E2', Price: 7223.00, Link: "#", Description: 'XL15+ Controller, 15”, 12 DC In, 6 Relay Out, 4 Analog In, (mA/V), dual Ethernet' },
            { Number: 'HE - XP7E3', Price: 7283.00, Link: "#", Description: 'XL15+ Controller, 15", 12 DC In, 12 DC Out, 2 Analog In, (mA/V), dual Ethernet' },
            { Number: 'HE - XP7E4', Price: 7564.00, Link: "#", Description: 'XL15+ Controller, 15”, 24 DC In, 16 DC Out, 2 Analog In (mA/V), dual Ethernet' },
            { Number: 'HE - XP7E5', Price: 7873.00, Link: "#", Description: 'XL15+ Controller, 15", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out, dual Ethernet' },
            { Number: 'HE - XP7E6', Price: 8155.00, Link: "#", Description: 'XL15+ Controller, 15", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out, dual Ethernet' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog'],
            display: ['15in'],
            connectivity: ['can', 'ethernet'],
            environment: ['standard'],
            size: ['large'],
            industry: ['manufacturing', 'oem', 'other']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: true,
        featuredScore: 52
    },
    {
        id: 'canvas10d',
        name: 'Canvas 10D',
        category: 'Canvas PLC/HMI',
        categoryKey: 'ocs',
        desc: 'All Canvas 10D units feature a built-in logic engine, operator interface, networking and I/O',
        image: '',
        icon: 'OCS',
        tags: ['10.1-inch', 'canvas', 'all-in-one'],
        partNumbers: [
            { Number: "HE - CV - 101D-00", Price: 3679.00, Link: "#", Description: 'Canvas 10D Controller 10.1", no built in IO, dual Ethernet and dual CAN' },
            { Number: "HE - CV - 101D-02", Price: 3775.00, Link: "#", Description: 'Canvas 10D Controller 10.1", 12 DC In, 6 Relay Out, 4 Analog In, (mA/V), dual Ethernet and dual CAN' },
            { Number: "HE - CV - 101D-03", Price: 3872.00, Link: "#", Description: 'Canvas 10D Controller 10.1", 12 DC In, 12 DC Out, 2 Analog In, (mA/V), dual Ethernet and dual CAN' },
            { Number: "HE - CV - 101D-04", Price: 4002.00, Link: "#", Description: 'Canvas 10D Controller 10.1", 24 DC In, 16 DC Out, 2 Analog In (mA/V), dual Ethernet and dual CAN' },
            { Number: "HE - CV - 101D-05", Price: 4160.00, Link: "#", Description: 'Canvas 10D Controller 10.1", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out, dual Ethernet and dual CAN' },
            { Number: "HE - CV - 101D-06", Price: 4326.00, Link: "#", Description: 'Canvas 10D Controller 10.1", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out, dual Ethernet and dual CAN' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog'],
            display: ['10.1in'],
            connectivity: ['can', 'ethernet'],
            environment: ['standard'],
            size: ['large'],
            industry: ['manufacturing', 'oem', 'other']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 52
    },
    {
        id: 'x2',
        name: 'X2',
        category: 'Micro OCS',
        categoryKey: 'ocs',
        desc: 'Entry-level Micro OCS with compact monochrome display, onboard I/O, and CsCAN expansion support.',
        image: '',
        icon: 'OCS',
        tags: ['micro', 'compact', 'entry-level'],
        partNumbers: [
            { Number: 'HE - X2A', Price: 339.00, Link: "#", Description: 'X2 Controller 2.2", 12 DC In, 12 DC Out, 4 Analog In (mA), 2 Analog Out (mA)' },
            { Number: 'HE - X2R', Price: 339.00, Link: "#", Description: 'X2 Controller 2.2", 12 DC In, 2 DC Out, 6 Relay Out, 4 Analog In (mA), 2 Analog Out (mA)' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['2.2in'],
            connectivity: ['can', 'serial'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'oem', 'other']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 52
    },
    {
        id: 'x4',
        name: 'X4',
        category: 'Micro OCS',
        categoryKey: 'ocs',
        desc: 'Slim 4.3" Micro OCS with Ethernet, onboard analog and digital I/O, and CsCAN support.',
        image: '',
        icon: 'OCS',
        tags: ['micro', 'ethernet', 'slim'],
        partNumbers: [
            { Number: 'HE - X4A', Price: 679.00, Link: "#", Description: 'X4 Controller 4.3", 12 DC In, 12 DC Out, 4 Analog In (mA/RTD), 2 Analog Out (mA)' },
            { Number: 'HE - X4R', Price: 679.00, Link: "#", Description: 'X4 Controller 4.3", 12 DC In, 2 DC Out, 6 Relay Out, 4 Analog In (mA/RTD), 2 Analog Out (mA)' },
            { Number: 'HE - X4R - V20', Price: 679.00, Link: "#", Description: 'X4 Controller 4.3", 12 DC In, 2 DC Out, 6 Relay Out, 4 Analog In (2 x 0-10V, 2 mA/RTD), 2 Analog Out (mA)' },
            { Number: 'HE - X4R - V42', Price: 679.00, Link: "#", Description: 'X4 Controller 4.3", 12 DC In, 2 DC Out, 6 Relay Out, 4 Analog In (0-10V), 2 Analog Out (0-10V)' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['4.3in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 74
    },
    {
        id: 'xlee',
        name: 'XLEe',
        category: 'Micro OCS',
        categoryKey: 'ocs',
        desc: 'All XLEe units feature a built-in logic engine, operator interface, networking and I/O, and Ethernet standard',
        image: '',
        icon: 'XLE',
        tags: ['touchscreen', 'micro'],
        partNumbers: [
            { Number: 'HE - XE1E0', Price: 643.00, Link: "#", Description: 'XLEe Controller 2.2", no built in IO' },
            { Number: 'HE - XE1E2', Price: 751.00, Link: "#", Description: 'XLEe Controller 2.2", 12 DC In, 6 Relay Out, 4 Analog In, (mA/V)' },
            { Number: 'HE - XE1E3', Price: 850.00, Link: "#", Description: 'XLEe Controller 2.2", 12 DC In, 12 DC Out, 2 Analog In, (mA/V)' },
            { Number: 'HE - XE1E4', Price: 948.00, Link: "#", Description: 'XLEe Controller 2.2", 24 DC In, 16 DC Out, 2 Analog In (mA/V)' },
            { Number: 'HE - XE1E5', Price: 1119.00, Link: "#", Description: 'XLEe Controller 2.2", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out' },
            { Number: 'HE - XE1E6', Price: 1286.00, Link: "#", Description: 'XLEe Controller 2.2", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['2.2in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 62
    },
    {
        id: 'xlt',
        name: 'XLT',
        category: 'Micro OCS',
        categoryKey: 'ocs',
        desc: 'All XLT units feature a built-in logic engine, operator interface, networking and I/O.  Logic engine features 256KB of application memory',
        image: '',
        icon: 'XLT',
        tags: ['touchscreen', 'micro'],
        partNumbers: [
            { Number: 'HE - XT100', Price: 1145.00, Link: "#", Description: 'XLT Controller 3.5", no built in IO' },
            { Number: 'HE - XT102', Price: 1254.00, Link: "#", Description: 'XLT Controller 3.5", 12 DC In, 6 Relay Out, 4 Analog In, (mA/V)' },
            { Number: 'HE - XT103', Price: 1349.00, Link: "#", Description: 'XLT Controller 3.5", 12 DC In, 12 DC Out, 2 Analog In, (mA/V)' },
            { Number: 'HE - XT104', Price: 1450.00, Link: "#", Description: 'XLT Controller 3.5", 24 DC In, 16 DC Out, 2 Analog In (mA/V)' },
            { Number: 'HE - XT105', Price: 1619.00, Link: "#", Description: 'XLT Controller 3.5", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out' },
            { Number: 'HE - XT106', Price: 1789.00, Link: "#", Description: 'XLT Controller 3.5", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['3.5in'],
            connectivity: ['ethernet', 'can'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 62
    },
    {
        id: 'xle',
        name: 'XLE',
        category: 'Micro OCS',
        categoryKey: 'ocs',
        desc: 'All XLE units feature a built-in logic engine, operator interface, networking and I/O',
        image: '',
        icon: 'XLE',
        tags: ['touchscreen', 'micro'],
        partNumbers: [
            { Number: 'HE - XE100', Price: 643.00, Link: "#", Description: 'XLE Controller 2.2", no built in IO' },
            { Number: 'HE - XE102', Price: 751.00, Link: "#", Description: 'XLE Controller 2.2", 12 DC In, 6 Relay Out, 4 Analog In, (mA/V)' },
            { Number: 'HE - XE103', Price: 850.00, Link: "#", Description: 'XLE Controller 2.2", 12 DC In, 12 DC Out, 2 Analog In, (mA/V)' },
            { Number: 'HE - XE104', Price: 948.00, Link: "#", Description: 'XLE Controller 2.2", 24 DC In, 16 DC Out, 2 Analog In (mA/V)' },
            { Number: 'HE - XE105', Price: 1119.00, Link: "#", Description: 'XLE Controller 2.2", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out' },
            { Number: 'HE - XE106', Price: 1286.00, Link: "#", Description: 'XLE Controller 2.2", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['2.2in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 62
    },
    {
        id: 'xl4prime',
        name: 'XL4 Prime',
        category: 'Micro OCS',
        categoryKey: 'ocs',
        desc: 'The XL4 Prime sets the standard for functionality and performance',
        image: '',
        icon: 'OCS',
        tags: ['touchscreen', 'micro'],
        partNumbers: [
            { Number: 'HE - XPC1E0', Price: 1461.00, Link: "#", Description: 'XL4 Prime Controller 3.5" with Improved Performance, no built in I/O' },
            { Number: 'HE - XPC1E2', Price: 1564.00, Link: "#", Description: 'XL4 Prime Controller 3.5" with Improved Performance, 12 DC In, 6 Relay Out, 4 Analog In, (mA/V)' },
            { Number: 'HE - XPC1E3', Price: 1658.00, Link: "#", Description: 'XL4 Controller 3.5" with Improved Performance, 12 DC In, 12 DC Out, 2 Analog In, (mA/V)' },
            { Number: 'HE - XPC1E4', Price: 1762.00, Link: "#", Description: 'XL4 Prime Controller 3.5" with Improved Performance, 24 DC In, 16 DC Out, 2 Analog In (mA/V)' },
            { Number: 'HE - XPC1E5', Price: 1901.00, Link: "#", Description: 'XL4 Prime Controller 3.5" with Improved Performance, 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out' },
            { Number: 'HE - XPC1E6', Price: 2060.00, Link: "#", Description: 'XL4 Prime Controller 3.5" with Improved Performance, 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['3.5in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 62
    },
    {
        id: 'x5prime',
        name: 'X5 Prime',
        category: 'Micro OCS',
        categoryKey: 'ocs',
        desc: 'X5 Prime X5 Prime Controller 4.3", 4 DC In, 4 DC Out, 4 Analog In (mA/V)',
        image: '',
        icon: 'OCS',
        tags: ['touchscreen', 'micro'],
        partNumbers: [
            { Number: 'HE - XP5', Price: 1034.00, Link: "#", Description: '4.3" Prime Controller with Improved Performance, 4 DC In, 4 DC Out, 4 Analog In (mA/V)' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['4.3in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 62
    },
    {
        id: 'x5',
        name: 'X5',
        category: 'Micro OCS',
        categoryKey: 'ocs',
        desc: '4.3" Micro OCS with touchscreen, built-in I/O, and Ethernet; mature line with X5 Prime as its upgrade path.',
        image: '',
        icon: 'OCS',
        tags: ['touchscreen', 'micro', 'mature'],
        partNumbers: [
            { Number: 'HE - X5', Price: 976.00, Link: "#", Description: '4.3″ Controller, 4 DC In, 4 DC Out, 4 Analog In (mA/V)' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['4.3in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: true,
        isEndOfLife: false,
        featuredScore: 62
    },
    {
        id: 'x7',
        name: 'X7',
        category: 'Micro OCS',
        categoryKey: 'ocs',
        desc: '7" Micro OCS designed for cost-effective control with logging, networking, and expandable onboard I/O.',
        image: '',
        icon: 'OCS',
        tags: ['7-inch', 'ethernet', 'web-compatible'],
        partNumbers: [
            { Number: 'HE - X7A', Price: 794.00, Link: "#", Description: 'X7 Controller 7", 12 DC In, 12 DC Out, 4 Analog In (mA/RTD), 2 Analog Out (mA)' },
            { Number: 'HE - X7R', Price: 794.00, Link: "#", Description: 'X7 Controller 7", 12 DC In, 2 DC Out, 6 Relay Out, 4 Analog In (mA/RTD), 2 Analog Out (mA)' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['7in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['mid'],
            industry: ['manufacturing', 'water', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 82
    },
    {
        id: 'x10',
        name: 'X10',
        category: 'Micro OCS',
        categoryKey: 'ocs',
        desc: '10.1" Micro OCS with larger HMI, onboard I/O, and Ethernet/CAN/serial connectivity for broader machine control.',
        image: '',
        icon: 'OCS',
        tags: ['10.1-inch', 'large-display', 'ethernet'],
        partNumbers: [
            { Number: 'HE - X10A', Price: 1139.00, Link: "#", Description: 'X10 Controller 10.1", 12 DC In, 12 DC Out, 4 Analog In (mA/RTD), 2 Analog Out (mA)' },
            { Number: 'HE - X10R', Price: 1139.00, Link: "#", Description: 'X10 Controller 10.1", 12 DC In, 2 DC Out, 6 Relay Out, 4 Analog In (mA/RTD), 2 Analog Out (mA)' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog'],
            display: ['10.1in'],
            connectivity: ['ethernet', 'can'],
            environment: ['standard'],
            size: ['large'],
            industry: ['manufacturing', 'water', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 88
    },
    {
        id: 'xl4',
        name: 'XL4',
        category: 'XL Series OCS',
        categoryKey: 'ocs',
        desc: '3.5" XL Series all-in-one controller with touchscreen, Ethernet, CsCAN, and multiple onboard I/O configurations.',
        image: '',
        icon: 'OCS',
        tags: ['xl-series', 'touchscreen', 'mature'],
        partNumbers: [
            { Number: 'HE - XC1E0', Price: 1461.00, Link: "#", Description: 'XL4 Controller 3.5", no built in IO' },
            { Number: 'HE - XC1E2', Price: 1564.00, Link: "#", Description: 'XL4 Controller 3.5", 12 DC In, 6 Relay Out, 4 Analog In, (mA/V)' },
            { Number: 'HE - XC1E3', Price: 1658.00, Link: "#", Description: 'XL4 Controller 3.5", 12 DC In, 12 DC Out, 2 Analog In, (mA/V)' },
            { Number: 'HE - XC1E4', Price: 1762.00, Link: "#", Description: 'XL4 Controller 3.5", 24 DC In, 16 DC Out, 2 Analog In (mA/V)' },
            { Number: 'HE - XC1E5', Price: 1901.00, Link: "#", Description: 'XL4 Controller 3.5", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out' },
            { Number: 'HE - XC1E6', Price: 2060.00, Link: "#", Description: 'XL4 Controller 3.5", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['3.5in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'water', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: true,
        isEndOfLife: false,
        featuredScore: 60
    },
    {
        id: 'xl6-prime',
        name: 'XL6 Prime',
        category: 'XL Prime All-in-One PLC/HMI',
        categoryKey: 'ocs',
        desc: 'All OCS units feature a built-in logic engine, operator interface, networking and I/O.',
        image: '',
        icon: 'OCS',
        tags: ['xl-prime', 'touchscreen', 'prime'],
        partNumbers: [
            { Number: 'HE - XPL1E0', Price: 2013.00, Link: "#", Description: 'XL6 Prime Controller 5.7" with Improved Performance, no built in IO' },
            { Number: 'HE - XPL1E2', Price: 2116.00, Link: "#", Description: 'XL6 Prime Controller 5.7" with Improved Performance, 12 DC In, 6 Relay Out, 4 Analog In, (mA/V)' },
            { Number: 'HE - XPL1E3', Price: 2190.00, Link: "#", Description: 'XL6 Prime Controller 5.7" with Improved Performance, 12 DC In, 12 DC Out, 2 Analog In, (mA/V)' },
            { Number: 'HE - XPL1E4', Price: 2275.00, Link: "#", Description: 'XL6 Prime Controller 5.7" with Improved Performance, 24 DC In, 16 DC Out, 2 Analog In (mA/V)' },
            { Number: 'HE - XPL1E5', Price: 2417.00, Link: "#", Description: 'XL6 Prime Controller 5.7" with Improved Performance, 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out' },
            { Number: 'HE - XPL1E6', Price: 2533.00, Link: "#", Description: 'XL6 Prime Controller 5.7" with Improved Performance, 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['5.7in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['mid'],
            industry: ['manufacturing', 'water', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 84
    },
    {
        id: 'xl7-prime',
        name: 'XL7 Prime',
        category: 'XL Prime All-in-One PLC/HMI',
        categoryKey: 'ocs',
        desc: 'All XL7 Prime units feature a built-in logic engine, operator interface, networking and I/O.',
        image: '',
        icon: 'OCS',
        tags: ['7-inch', 'xl-prime', 'featured'],
        partNumbers: [
            { Number: 'HE - XPW1E0', Price: 2622.00, Link: "#", Description: 'XL7 Prime Controller 7" with Improved Performance, no built in IO, dual Ethernet' },
            { Number: 'HE - XPW1E2', Price: 2726.00, Link: "#", Description: 'XL7 Prime Controller 7" with Improved Performance, 12 DC In, 6 Relay Out, 4 Analog In, (mA/V), dual Ethernet' },
            { Number: 'HE - XPW1E3', Price: 2818.00, Link: "#", Description: 'XL7 Prime Controller 7" with Improved Performance, 12 DC In, 12 DC Out, 2 Analog In, (mA/V), dual Ethernet' },
            { Number: 'HE - XPW1E4', Price: 2921.00, Link: "#", Description: 'XL7 Prime Controller 7" with Improved Performance, 24 DC In, 16 DC Out, 2 Analog In (mA/V), dual Ethernet' },
            { Number: 'HE - XPW1E5', Price: 3068.00, Link: "#", Description: 'XL7 Prime Controller 7" with Improved Performance, 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out, dual Ethernet' },
            { Number: 'HE - XPW1E6', Price: 3238.00, Link: "#", Description: 'XL7 Prime Controller 7" with Improved Performance, 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out, dual Ethernet' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['7in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['mid'],
            industry: ['manufacturing', 'water', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 90
    },
    {
        id: 'xl10-prime',
        name: 'XL10 Prime',
        category: 'XL Prime All-in-One PLC/HMI',
        categoryKey: 'ocs',
        desc: '10.4" XL Prime OCS with dual Ethernet, touchscreen, and high-capacity logic and register space.',
        image: '',
        icon: 'OCS',
        tags: ['10.4-inch', 'xl-prime', 'dual-ethernet'],
        partNumbers: [
            { Number: 'HE - XPV1E0', Price: 4022.00, Link: "#", Description: 'XL10 Prime Controller 10.4" with Improved Performance, no built in IO, dual Ethernet' },
            { Number: 'HE - XPV1E2', Price: 4118.00, Link: "#", Description: 'XL10 Prime Controller 10.4" with Improved Performance, 12 DC In, 6 Relay Out, 4 Analog In, (mA/V), dual Ethernet' },
            { Number: 'HE - XPV1E3', Price: 4164.00, Link: "#", Description: 'XL10 Prime Controller 10.4" with Improved Performance, 12 DC In, 12 DC Out, 2 Analog In, (mA/V), dual Ethernet' },
            { Number: 'HE - XPV1E4', Price: 4345.00, Link: "#", Description: 'XL10 Prime Controller 10.4" with Improved Performance, 24 DC In, 16 DC Out, 2 Analog In (mA/V), dual Ethernet' },
            { Number: 'HE - XPV1E5', Price: 4502.00, Link: "#", Description: 'XL10 Prime Controller 10.4" with Improved Performance, 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out, dual Ethernet' },
            { Number: 'HE - XPV1E6', Price: 4669.00, Link: "#", Description: 'XL10 Prime Controller 10.4" with Improved Performance, 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out, dual Ethernet' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog'],
            display: ['10.4in'],
            connectivity: ['ethernet'],
            environment: ['standard'],
            size: ['large'],
            industry: ['manufacturing', 'water', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 92
    },
    {
        id: 'xl10w-prime',
        name: 'XL10W Prime',
        category: 'XL Prime All-in-One PLC/HMI',
        categoryKey: 'ocs',
        desc: 'Wide-format 10" XL Prime controller with integrated HMI, networking, and onboard I/O options.',
        image: '',
        icon: 'OCS',
        tags: ['10.1-inch', 'wide', 'xl-prime'],
        partNumbers: [
            { Number: 'HE - X10PE0', Price: 3449.00, Link: "#", Description: 'XL10W Prime Controller 10.1” Widescreen with Improved Performance, no built-in I/O, dual Ethernet' },
            { Number: 'HE - X10PE2', Price: 3545.00, Link: "#", Description: 'XL10W Prime Controller 10.1” Widescreen with Improved Performance, 12 DC In, 6 Relay Out, 4 Analog In, (mA/V), dual Ethernet' },
            { Number: 'HE - X10PE3', Price: 3642.00, Link: "#", Description: 'XL10W Prime Controller 10.1” Widescreen with Improved Performance, 12 DC In, 12 DC Out, 2 Analog In, (mA/V), dual Ethernet' },
            { Number: 'HE - X10PE4', Price: 3772.00, Link: "#", Description: 'XL10W Prime Controller 10.1” Widescreen with Improved Performance, 24 DC In, 16 DC Out, 2 Analog In (mA/V), dual Ethernet' },
            { Number: 'HE - X10PE6', Price: 4096.00, Link: "#", Description: 'XL10W Prime Controller 10.1” Widescreen with Improved Performance, 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out, dual Ethernet' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog'],
            display: ['10.1in'],
            connectivity: ['ethernet'],
            environment: ['standard'],
            size: ['large'],
            industry: ['manufacturing', 'water', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 91
    },
    {
        id: 'xl15-prime',
        name: 'XL15 Prime',
        category: 'XL Prime All-in-One PLC/HMI',
        categoryKey: 'ocs',
        desc: '15" XL Prime OCS for larger operator interfaces with advanced processor and modernized memory architecture.',
        image: '',
        icon: 'OCS',
        tags: ['15-inch', 'large-display', 'xl-prime'],
        partNumbers: [
            { Number: 'HE - XP15E0', Price: 4599.00, Link: "#", Description: ' XL15 Prime Controller 15", no built in IO, dual Ethernet' },
            { Number: 'HE - XP15E2', Price: 4695.00, Link: "#", Description: 'XL15 Prime Controller, 15”, 12 DC In, 6 Relay Out, 4 Analog In, (mA/V), dual Ethernet' },
            { Number: 'HE - XP15E3', Price: 4792.00, Link: "#", Description: 'XL15 Prime Controller, 15", 12 DC In, 12 DC Out, 2 Analog In, (mA/V), dual Ethernet' },
            { Number: 'HE - XP15E4', Price: 4922.00, Link: "#", Description: 'XL15 Prime Controller, 15”, 24 DC In, 16 DC Out, 2 Analog In (mA/V), dual Ethernet' },
            { Number: 'HE - XP15E5', Price: 5080.00, Link: "#", Description: 'XL15 Prime Controller, 15", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out, dual Ethernet' },
            { Number: 'HE - XP15E6', Price: 5246.00, Link: "#", Description: 'XL 15 Prime Controller, 15", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out, dual Ethernet' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog'],
            display: ['15in'],
            connectivity: ['ethernet'],
            environment: ['standard'],
            size: ['large'],
            industry: ['manufacturing', 'water', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 96
    },
    {
        id: 'exlw',
        name: 'EXLW',
        category: 'EXLW',
        categoryKey: 'ocs',
        desc: 'All EXL6 units feature a built-in logic engine, operator interface, networking and I/O.',
        image: '',
        icon: 'EXLW',
        tags: ['7-inch'],
        partNumbers: [
            { Number: 'HE - EXLWE0', Price: 2013.00, Link: "#", Description: 'EXLW Controller 7", no built in IO' },
            { Number: 'HE - EXLWE2', Price: 2116.00, Link: "#", Description: 'EXLW Controller 7", 12 DC In, 6 Relay Out, 4 Analog In, (mA/V)' },
            { Number: 'HE - EXLWE3', Price: 2190.00, Link: "#", Description: 'EXLW Controller 7", 12 DC In, 12 DC Out, 2 Analog In, (mA/V)' },
            { Number: 'HE - EXLWE4', Price: 2275.00, Link: "#", Description: 'EXLW Controller 7", 24 DC In, 16 DC Out, 2 Analog In (mA/V)' },
            { Number: 'HE - EXLWE5', Price: 2417.00, Link: "#", Description: 'EXLW Controller 7", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out' },
            { Number: 'HE - EXLWE6', Price: 2533.00, Link: "#", Description: 'EXLW Controller 7", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['7in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['mid'],
            industry: ['manufacturing', 'water', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: true,
        isEndOfLife: false,
        featuredScore: 86
    },
    {
        id: 'exl6',
        name: 'EXL6',
        category: 'EXL',
        categoryKey: 'ocs',
        desc: 'All EXL6 units feature a built-in logic engine, operator interface, networking and I/O.',
        image: '',
        icon: 'EXL',
        tags: ['5.7-inch'],
        partNumbers: [
            { Number: 'HE - EXL1E0', Price: 2013.00, Link: "#", Description: 'EXL6 Controller 5.7", no built in IO' },
            { Number: 'HE - EXL1E2', Price: 2116.00, Link: "#", Description: 'EXL6 Controller 5.7", 12 DC In, 6 Relay Out, 4 Analog In, (mA/V)' },
            { Number: 'HE - EXL1E3', Price: 2190.00, Link: "#", Description: 'EXL6 Controller 5.7", 12 DC In, 12 DC Out, 2 Analog In, (mA/V)' },
            { Number: 'HE - EXL1E4', Price: 2275.00, Link: "#", Description: 'EXL6 Controller 5.7", 24 DC In, 16 DC Out, 2 Analog In (mA/V)' },
            { Number: 'HE - EXL1E5', Price: 2417.00, Link: "#", Description: 'EXL6 Controller 5.7", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out' },
            { Number: 'HE - EXL1E6', Price: 2533.00, Link: "#", Description: 'EXL6 Controller 5.7", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['5.7in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['mid'],
            industry: ['manufacturing', 'water', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: true,
        isEndOfLife: false,
        featuredScore: 86
    },
    {
        id: 'xlw-prime',
        name: 'XLW Prime',
        category: 'XL Prime All-in-One PLC/HMI',
        categoryKey: 'ocs',
        desc: '7" wide-screen XL Prime controller with Ethernet, serial, CsCAN, and multiple I/O configurations.',
        image: '',
        icon: 'OCS',
        tags: ['7-inch', 'wide', 'xl-prime'],
        partNumbers: [
            { Number: 'HE - XPLWE0', Price: 2013.00, Link: "#", Description: 'XLW Prime Controller 7" with Improved Performance, no built in IO' },
            { Number: 'HE - XPLWE2', Price: 2116.00, Link: "#", Description: 'XLW Prime Controller 7" with Improved Performance, 12 DC In, 6 Relay Out, 4 Analog In, (mA/V)' },
            { Number: 'HE - XPLWE3', Price: 2190.00, Link: "#", Description: 'XLW Prime Controller 7" with Improved Performance, 12 DC In, 12 DC Out, 2 Analog In, (mA/V)' },
            { Number: 'HE - XPLWE4', Price: 2275.00, Link: "#", Description: 'XLW Prime Controller 7" with Improved Performance, 24 DC In, 16 DC Out, 2 Analog In (mA/V)' },
            { Number: 'HE - XPLWE5', Price: 2417.00, Link: "#", Description: 'XLW Prime Controller 7" with Improved Performance, 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out' },
            { Number: 'HE - XPLWE6', Price: 2533.00, Link: "#", Description: 'XLW Prime Controller 7" with Improved Performance, 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['7in'],
            connectivity: ['ethernet', 'can', 'serial'],
            environment: ['standard'],
            size: ['mid'],
            industry: ['manufacturing', 'water', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 86
    },
    {
        id: 'canvas-5',
        name: 'Canvas 5',
        category: 'Canvas PLC/HMI',
        categoryKey: 'ocs',
        desc: 'Canvas 5 Controller 4.3", 4 DC In, 4 DC Out, 4 Analog In (mA/V) The Canvas 5 is one of the new additions to the Canvas Collection',
        image: '',
        icon: 'OCS',
        tags: ['canvas', 'enhanced-graphics', '4.3-inch'],
        partNumbers: [{ Number: 'HE-CV-043C-01', Price: 1264.00, Link: "#", Description: 'Canvas 5 Controller 4.3", 4 DC In, 4 DC Out, 4 Analog In (mA/V)' }],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog'],
            display: ['4.3in'],
            connectivity: ['ethernet', 'can'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'water', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: true,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 94
    },
    {
        id: 'canvas-4',
        name: 'Canvas 4',
        category: 'Canvas PLC/HMI',
        categoryKey: 'ocs',
        desc: '3.5" Canvas controller with enhanced graphics, 2MB logic memory, Ethernet, serial, and CAN.',
        image: '',
        icon: 'OCS',
        tags: ['canvas', 'enhanced-graphics', '3.5-inch'],
        partNumbers: [
            { Number: 'HE - CV-035C-00', Price: 1691.00, Link: "#", Description: 'Canvas 4 Controller 3.5", no built in IO' },
            { Number: 'HE - CV-035C-02', Price: 1794.00, Link: "#", Description: 'Canvas 4 Controller 3.5", 12 DC In, 6 Relay Out, 4 Analog In, (mA/V)' },
            { Number: 'HE - CV-035C-03', Price: 1888.00, Link: "#", Description: 'Canvas 4 Controller 3.5", 12 DC In, 12 DC Out, 2 Analog In, (mA/V)' },
            { Number: 'HE - CV-035C-04', Price: 1992.00, Link: "#", Description: 'Canvas 4 Controller 3.5", 24 DC In, 16 DC Out, 2 Analog In (mA/V)' },
            { Number: 'HE - CV-035C-05', Price: 2131.00, Link: "#", Description: 'Canvas 4 Controller 3.5", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out' },
            { Number: 'HE - CV-035C-06', Price: 2290.00, Link: "#", Description: 'Canvas 4 Controller 3.5", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['3.5in'],
            connectivity: ['ethernet', 'can', 'serial', 'usb'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'water', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 94
    },
    {
        id: 'canvas-7d',
        name: 'Canvas 7D',
        category: 'Canvas PLC/HMI',
        categoryKey: 'ocs',
        desc: 'All Canvas 7D units feature a built-in logic engine, operator interface, networking and I/O',
        image: '',
        icon: 'OCS',
        tags: ['canvas', '7-inch'],
        partNumbers: [
            { Number: 'HE - CV-070D-00', Price: 2852.00, Link: "#", Description: 'Canvas 7D Controller 7", no built in IO, dual Ethernet and dual CAN' },
            { Number: 'HE - CV-070D-02', Price: 2956.00, Link: "#", Description: 'Canvas 7D Controller 7", 12 DC In, 6 Relay Out, 4 Analog In, (mA/V), dual Ethernet and dual CAN' },
            { Number: 'HE - CV-070D-03', Price: 3048.00, Link: "#", Description: 'Canvas 7D Controller 7", 12 DC In, 12 DC Out, 2 Analog In, (mA/V), dual Ethernet and dual CAN' },
            { Number: 'HE - CV-070D-04', Price: 3151.00, Link: "#", Description: 'Canvas 7D Controller 7", 24 DC In, 16 DC Out, 2 Analog In (mA/V), dual Ethernet and dual CAN' },
            { Number: 'HE - CV-070D-05', Price: 3298.00, Link: "#", Description: 'Canvas 7D Controller 7", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out, dual Ethernet and dual CAN' },
            { Number: 'HE - CV-070D-06', Price: 3468.00, Link: "#", Description: 'Canvas 7D Controller 7", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out, dual Ethernet and dual CAN' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['7in'],
            connectivity: ['ethernet', 'can', 'serial', 'usbc'],
            environment: ['standard'],
            size: ['mid'],
            industry: ['manufacturing', 'water', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 97
    },
    {
        id: 'canvas-7',
        name: 'Canvas 7',
        category: 'Canvas PLC/HMI',
        categoryKey: 'ocs',
        desc: '7" Canvas all-in-one controller with upgraded graphics, WebMI, MQTT, and modern networking features.',
        image: '',
        icon: 'OCS',
        tags: ['canvas', '7-inch'],
        partNumbers: [
            { Number: 'HE - CV-070C-00', Price: 2243.00, Link: "#", Description: 'Canvas 7 Controller 7", no built in IO' },
            { Number: 'HE - CV-070C-02', Price: 2346.00, Link: "#", Description: 'Canvas 7 Controller 7", 12 DC In, 6 Relay Out, 4 Analog In, (mA/V)' },
            { Number: 'HE - CV-070C-03', Price: 2420.00, Link: "#", Description: 'Canvas 7 Controller 7", 12 DC In, 12 DC Out, 2 Analog In, (mA/V)' },
            { Number: 'HE - CV-070C-04', Price: 2505.00, Link: "#", Description: 'Canvas 7 Controller 7", 24 DC In, 16 DC Out, 2 Analog In (mA/V)' },
            { Number: 'HE - CV-070C-05', Price: 2647.00, Link: "#", Description: 'Canvas 7 Controller 7", 12 DC In, 12 DC Out, 2 Analog In (mA/V/Tc/mV/RTD), 2 Analog Out' },
            { Number: 'HE - CV-070C-06', Price: 2763.00, Link: "#", Description: 'Canvas 7 Controller 7", 12 DC In, 12 DC Out, 6 Analog In (mA/V/Tc/mV/RTD), 4 Analog Out' }
        ],
        costs: [],
        filters: {
            type: ['ocs'],
            io: ['analog', 'digital'],
            display: ['7in'],
            connectivity: ['ethernet', 'can', 'serial', 'usbc'],
            environment: ['standard'],
            size: ['mid'],
            industry: ['manufacturing', 'water', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 97
    },
    {
        id: 'cpu200',
        name: 'CPU200',
        category: 'Modular Controller',
        categoryKey: 'modular',
        desc: 'Micro modular controller without built-in I/O, designed for OCS-I/O expansion and tough industrial applications.',
        image: '',
        icon: 'MOD',
        tags: ['modular', 'no-display', 'ocs-io'],
        partNumbers: [],
        costs: [],
        filters: {
            type: ['modular'],
            io: [],
            display: ['none'],
            connectivity: ['ethernet', 'can', 'serial', 'usb'],
            environment: ['standard', 'harsh'],
            size: ['compact'],
            industry: ['manufacturing', 'oem', 'other']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 89
    },
    {
        id: 'cpu250',
        name: 'CPU250',
        category: 'Modular Controller',
        categoryKey: 'modular',
        desc: 'Micro modular controller with built-in digital and analog I/O plus support for local and remote OCS-I/O expansion.',
        image: '',
        icon: 'MOD',
        tags: ['modular', 'built-in-io', 'ocs-io'],
        partNumbers: [],
        costs: [],
        filters: {
            type: ['modular'],
            io: ['analog', 'digital'],
            display: ['none'],
            connectivity: ['ethernet', 'can', 'serial', 'usb'],
            environment: ['standard', 'harsh'],
            size: ['compact'],
            industry: ['manufacturing', 'oem', 'other']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 93
    },
    {
        id: 'cpu300-hmi-connect',
        name: 'CPU300 + HMI Connect',
        category: 'Modular Controller',
        categoryKey: 'modular',
        desc: 'High-performance modular controller with HMI Connect display options, dual Ethernet, USB-C, and local/remote OCS-I/O support.',
        image: '',
        icon: 'MOD',
        tags: ['modular', 'hmi-connect', 'dual-ethernet'],
        partNumbers: [
            { Number: 'HE959HMI - 10', Price: 703.00, Link: "#", Description: '10" HMI Connect Display, includes (1) HE-HMICBL-1M cable, requires (1) Canvas Series CPU' },
            { Number: 'HE959HMI - 15', Price: 1984.00, Link: "#", Description: '15" HMI Connect Display, includes (1) HE-HMICBL-1M cable, requires (1) Canvas Series CPU' },
            { Number: 'HE959AP - 10', Price: 1984.00, Link: "#", Description: 'Advanced 10" High-Bright IP67 Display, includes (1) HE-HMICBL-1M cable, requires (1) Canvas Series CPU' },
            { Number: 'HE959HMI - 04', Price: 358.00, Link: "#", Description: '4" HMI Connect Display, includes (1) HE-HMICBL-1M cable, requires (1) Canvas Series CPU' },
            { Number: 'HE959HMI - 07', Price: 473.00, Link: "#", Description: '7" HMI Connect Display, includes (1) HE-HMICBL-1M cable, requires (1) Canvas Series CPU' },
            { Number: 'HE959AP - 07', Price: 1264.00, Link: "#", Description: 'Advanced 7" High-Bright IP67 Display, includes (1) HE-HMICBL-1M cable, requires (1) Canvas Series CPU' }
        ],
        costs: [],
        filters: {
            type: ['modular'],
            io: ['analog', 'digital', 'high-density'],
            display: ['4in', '7in', '9in', '15in'],
            connectivity: ['ethernet', 'can', 'serial', 'usb'],
            environment: ['standard', 'harsh'],
            size: ['large'],
            industry: ['manufacturing', 'water', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 99
    },
    {
        id: 'rcc6512',
        name: 'RCC6512',
        category: 'Screenless PLC',
        categoryKey: 'screenless',
        desc: 'Compact screenless controller with digital and analog I/O plus Ethernet and CAN for remote or embedded control.',
        image: '',
        icon: 'PLC',
        tags: ['screenless', 'compact', 'ethernet'],
        partNumbers: [],
        costs: [],
        filters: {
            type: ['screenless'],
            io: ['analog', 'digital'],
            display: ['none'],
            connectivity: ['ethernet', 'can'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'water', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 83
    },
    {
        id: 'rcc972',
        name: 'RCC972',
        category: 'Remote I/O',
        categoryKey: 'remote-io',
        desc: 'CsCAN remote I/O module for distributed I/O applications with compact DIN-rail mounting.',
        image: '',
        icon: 'RIO',
        tags: ['cscan', 'din-rail', 'distributed'],
        partNumbers: [],
        costs: [],
        filters: {
            type: ['remote-io'],
            io: ['digital'],
            display: ['none'],
            connectivity: ['can'],
            environment: ['standard', 'harsh'],
            size: ['compact'],
            industry: ['manufacturing', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 45
    },
    {
        id: 'rcc9370',
        name: 'RCC9370',
        category: 'Remote I/O',
        categoryKey: 'remote-io',
        desc: 'Hybrid remote I/O with Ethernet and CsCAN connectivity and a higher-density point mix.',
        image: '',
        icon: 'RIO',
        tags: ['ethernet-ip', 'cscan', 'high-density'],
        partNumbers: [],
        costs: [],
        filters: {
            type: ['remote-io'],
            io: ['analog', 'digital', 'high-density'],
            display: ['none'],
            connectivity: ['ethernet', 'can'],
            environment: ['standard'],
            size: ['mid'],
            industry: ['manufacturing', 'water']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 85
    },
    {
        id: 'ocs-io',
        name: 'OCS-I/O',
        category: 'Expansion & Remote I/O',
        categoryKey: 'expansion',
        desc: 'Modular CsCAN I/O platform for local expansion or remote distributed I/O on Horner OCS systems.',
        image: '',
        icon: 'EXP',
        tags: ['ocs-io', 'modular-io', 'cscan'],
        partNumbers: [],
        costs: [],
        filters: {
            type: ['expansion', 'remote-io'],
            io: ['analog', 'digital', 'high-density'],
            display: ['none'],
            connectivity: ['can'],
            environment: ['standard'],
            size: ['mid'],
            industry: ['manufacturing', 'water', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 92
    },
    {
        id: 'micro-io-relay-module',
        name: 'Micro IO Relay Module',
        category: 'Expansion & Remote I/O',
        categoryKey: 'expansion',
        desc: 'Slim relay expansion module for Micro OCS and other Horner controllers with simple CAN communications.',
        image: '',
        icon: 'EXP',
        tags: ['relay', 'micro-io', 'can'],
        partNumbers: [],
        costs: [],
        filters: {
            type: ['expansion'],
            io: ['digital'],
            display: ['none'],
            connectivity: ['can'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 78
    },
    {
        id: 'hep050',
        name: 'HEP050',
        category: 'I/O Expansion',
        categoryKey: 'expansion',
        desc: 'Local I/O expansion module adding digital inputs and relay outputs to Horner controllers.',
        image: '',
        icon: 'EXP',
        tags: ['expansion', 'relay', 'digital'],
        partNumbers: [],
        costs: [],
        filters: {
            type: ['expansion'],
            io: ['digital'],
            display: ['none'],
            connectivity: [],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 40
    },
    {
        id: 'hep100',
        name: 'HEP100',
        category: 'I/O Expansion',
        categoryKey: 'expansion',
        desc: 'Mixed analog and digital I/O expansion module for additional local I/O capacity.',
        image: '',
        icon: 'EXP',
        tags: ['analog', 'mixed-io', 'expansion'],
        partNumbers: [],
        costs: [],
        filters: {
            type: ['expansion'],
            io: ['analog', 'digital'],
            display: ['none'],
            connectivity: [],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'hvac', 'water']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 70
    },
    {
        id: 'hep200',
        name: 'HEP200',
        category: 'I/O Expansion',
        categoryKey: 'expansion',
        desc: 'High-speed counter and encoder expansion module for motion-oriented applications.',
        image: '',
        icon: 'EXP',
        tags: ['hsc', 'encoder', 'motion'],
        partNumbers: [],
        costs: [],
        filters: {
            type: ['expansion'],
            io: ['hsc'],
            display: ['none'],
            connectivity: [],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 65
    },
    {
        id: 'hmt050',
        name: 'HMT050',
        category: 'HMI Display',
        categoryKey: 'hmi',
        desc: '5" standalone HMI touchscreen for use with external PLCs.',
        image: '',
        icon: 'HMI',
        tags: ['standalone-hmi', '5-inch', 'ethernet'],
        partNumbers: [],
        costs: [],
        filters: {
            type: ['hmi'],
            io: [],
            display: ['5in'],
            connectivity: ['ethernet', 'serial'],
            environment: ['standard'],
            size: ['compact'],
            industry: ['manufacturing', 'hvac', 'oem']
        },
        isNew: false,
        isFeatured: false,
        isMature: false,
        isEndOfLife: false,
        featuredScore: 50
    }//,
    // {
    //     id: 'hmt070',
    //     name: 'HMT070',
    //     category: 'HMI Display',
    //     categoryKey: 'hmi',
    //     desc: '7" standalone HMI with multi-touch and protocol-driver support for external PLC systems.',
    //     image: '',
    //     icon: 'HMI',
    //     tags: ['7-inch', 'multi-touch', 'usb'],
    //     partNumbers: [],
    //     costs: [],
    //     filters: {
    //         type: ['hmi'],
    //         io: [],
    //         display: ['7in'],
    //         connectivity: ['ethernet', 'serial', 'usb'],
    //         environment: ['standard'],
    //         size: ['mid'],
    //         industry: ['manufacturing', 'water', 'hvac']
    //     },
    //     isNew: false,
    //     isFeatured: false,
    //     isMature: false,
    //     isEndOfLife: false,
    //     featuredScore: 90
    // }
];

/* =============================================================
   FILTER DEFINITIONS
   ============================================================= */
const FILTER_DEFS = [
    {
        key: 'type',
        label: 'Product Type',
        options: [
            { value: 'ocs', label: 'All-in-One OCS' },
            { value: 'hmi', label: 'HMI Display' },
            { value: 'remote-io', label: 'Remote I/O' },
            { value: 'expansion', label: 'I/O Expansion' }
        ]
    },
    {
        key: 'display',
        label: 'Display Size',
        options: [
            { value: 'none', label: 'No Display' },
            { value: '2.2in', label: '2.2"' },
            { value: '3.5in', label: '3.5"' },
            { value: '4.3in', label: '4.3"' },
            { value: '5.7in', label: '5.7"' },
            { value: '7in', label: '7"' },
            { value: '10.1in', label: '10.1"' },
            { value: '10.4in', label: '10.4"' },
            { value: '15in', label: '15"' }
        ]
    },
    {
        key: 'io',
        label: 'I/O Type',
        options: [
            { value: 'digital', label: 'Digital I/O' },
            { value: 'analog', label: 'Analog I/O' },
            { value: 'can', label: 'CsCAN' },
            { value: 'hsc', label: 'High-Speed Counter' },
            { value: 'high-density', label: 'High Density' }
        ]
    },
    {
        key: 'connectivity',
        label: 'Connectivity',
        options: [
            { value: 'ethernet', label: 'Ethernet' },
            { value: 'can', label: 'CAN Bus' },
            { value: 'serial', label: 'Serial (RS232/485)' },
            { value: 'usba', label: 'USB A' },
            { value: 'usbc', label: 'USB C' },
            { value: 'usbmb', label: 'USB Mini-B' }
        ]
    },
    {
        key: 'environment',
        label: 'Environment',
        options: [
            { value: 'standard', label: 'Standard' },
            { value: 'harsh', label: 'Harsh / Industrial' }
        ]
    },
    {
        key: 'size',
        label: 'Form Factor',
        options: [
            { value: 'compact', label: 'Compact' },
            { value: 'mid', label: 'Mid-Size' },
            { value: 'large', label: 'Large' }
        ]
    },
    {
        key: 'industry',
        label: 'Industry / Application',
        options: [
            { value: 'manufacturing', label: 'Manufacturing' },
            { value: 'hvac', label: 'HVAC / Building' },
            { value: 'water', label: 'Water / Wastewater' },
            { value: 'oem', label: 'OEM Equipment' },
            { value: 'other', label: 'Other' }
        ]
    }
];

/* =============================================================
   ADAPTIVE QUESTIONNAIRE DEFINITION
   Each option maps to real filters. The engine chooses the next
   question based on what still narrows the remaining products.
   ============================================================= */
const QUESTIONS = [
    {
        id: 'goal',
        label: 'Your Application',
        question: 'What best describes your project goal?',
        hint: 'This is the strongest starting point and usually removes the most irrelevant products.',
        priority: 100,
        options: [
            {
                value: 'control-display',
                icon: 'OCS',
                label: 'Control + HMI Display',
                desc: 'I need a PLC and operator panel in one unit.',
                filters: { type: ['ocs'] }
            },
            {
                value: 'standalone-hmi',
                icon: 'HMI',
                label: 'HMI Only',
                desc: 'I already have a PLC and only need a display panel.',
                filters: { type: ['hmi'] }
            },
            {
                value: 'remote-io',
                icon: 'RIO',
                label: 'Remote / Distributed I/O',
                desc: 'I need remote I/O or distributed field I/O.',
                filters: { type: ['remote-io'] }
            },
            {
                value: 'expand-existing',
                icon: 'EXP',
                label: 'Expand Existing OCS',
                desc: 'I want to add I/O to an existing Horner controller.',
                filters: { type: ['expansion'] }
            }
        ]
    },
    {
        id: 'display_size',
        label: 'Display Size',
        question: 'What display size do you need?',
        hint: 'This only appears when multiple display-based products are still in play.',
        priority: 80,
        options: [
            {
                value: 'compact',
                icon: 'S',
                label: 'Compact (3.5" - 4.3")',
                desc: 'Space-saving footprint for simpler operator interfaces.',
                filters: { display: ['3.5in', '4in', '4.3in'] }
            },
            {
                value: 'mid',
                icon: 'M',
                label: 'Mid-Size (5" - 7")',
                desc: 'Balanced screen size for everyday machine interfaces.',
                filters: { display: ['5in', '5.7in', '7in'] }
            },
            {
                value: 'large',
                icon: 'L',
                label: 'Large (9" - 10.4")',
                desc: 'Best for trend screens, alarms, and better visibility.',
                filters: { display: ['10.1in', '10.4in'] }
            },
            {
                value: 'xlarge',
                icon: 'XL',
                label: 'Extra Large (15")',
                desc: 'Great for broad HMI layouts and high-detail screens.',
                filters: { display: ['15in'] }
            }
        ]
    },
    {
        id: 'io_type',
        label: 'I/O Requirements',
        question: 'What types of I/O signals does your application use?',
        hint: 'Only options that still match at least one remaining product are shown.',
        priority: 70,
        options: [
            {
                value: 'digital-only',
                icon: 'DI',
                label: 'Digital Only',
                desc: 'Discrete sensors, switches, relays, and on/off control.',
                filters: { io: ['digital'] }
            },
            {
                value: 'analog',
                icon: 'AI',
                label: 'Analog Signals',
                desc: 'Temperature, pressure, flow, and other analog values.',
                filters: { io: ['analog'] }
            },
            {
                value: 'motion',
                icon: 'HSC',
                label: 'Motion / Encoders',
                desc: 'High-speed counters, encoders, or positioning signals.',
                filters: { io: ['hsc'] }
            },
            {
                value: 'mixed',
                icon: 'ANY',
                label: 'Mixed / Unsure',
                desc: 'Keep all compatible I/O types in the result set.',
                filters: {}
            }
        ]
    },
    {
        id: 'connectivity',
        label: 'Connectivity',
        question: 'What network or bus connectivity do you need?',
        hint: 'This disappears automatically if only one connectivity path still fits.',
        priority: 60,
        options: [
            {
                value: 'ethernet-only',
                icon: 'ETH',
                label: 'Ethernet / EtherNet/IP',
                desc: 'TCP/IP, industrial Ethernet, or Ethernet-based integration.',
                filters: { connectivity: ['ethernet'] }
            },
            {
                value: 'can',
                icon: 'CAN',
                label: 'CsCAN Bus',
                desc: 'Horner CAN network connectivity.',
                filters: { connectivity: ['can'] }
            },
            {
                value: 'serial',
                icon: 'SER',
                label: 'Serial (RS232/485)',
                desc: 'Serial device communication or legacy integrations.',
                filters: { connectivity: ['serial'] }
            },
            {
                value: 'not-sure',
                icon: 'ANY',
                label: 'Not Sure',
                desc: 'Keep all remaining connectivity options.',
                filters: {}
            }
        ]
    },
    {
        id: 'environment',
        label: 'Environment',
        question: 'What environment will the product be installed in?',
        hint: 'Harsh-environment filtering is only asked when it still changes the answer.',
        priority: 50,
        options: [
            {
                value: 'standard',
                icon: 'STD',
                label: 'Standard Panel / Enclosure',
                desc: 'Typical cabinet or controlled equipment enclosure.',
                filters: {}
            },
            {
                value: 'harsh',
                icon: 'IP',
                label: 'Harsh / Industrial',
                desc: 'Vibration, moisture, wider temperature range, or tougher service.',
                filters: { environment: ['harsh'] }
            }
        ]
    },
    {
        id: 'industry',
        label: 'Industry',
        question: 'Which application is closest to your use case?',
        hint: 'Only shown when industry still helps split otherwise-similar products.',
        priority: 40,
        options: [
            {
                value: 'manufacturing',
                icon: 'MFG',
                label: 'Manufacturing',
                desc: 'Machines, production lines, material handling, and plant equipment.',
                filters: { industry: ['manufacturing'] }
            },
            {
                value: 'hvac',
                icon: 'HVAC',
                label: 'HVAC / Building',
                desc: 'Building systems, environmental controls, and facility automation.',
                filters: { industry: ['hvac'] }
            },
            {
                value: 'water',
                icon: 'WTR',
                label: 'Water / Wastewater',
                desc: 'Pumping, lift stations, treatment, or utility control.',
                filters: { industry: ['water'] }
            },
            {
                value: 'oem',
                icon: 'OEM',
                label: 'OEM Equipment',
                desc: 'Integrated machinery and repeatable equipment platforms.',
                filters: { industry: ['oem'] }
            },
            {
                value: 'other',
                icon: 'ANY',
                label: 'Other / General',
                desc: 'Do not narrow by industry yet.',
                filters: {}
            }
        ]
    }
];

/* =============================================================
   STATE
   ============================================================= */
let qHistory = [];
let currentQ = null;
let qAnswers = {};
let activeFilters = {};
let qCompleted = false;
let compareSelection = new Set();

/* =============================================================
   GENERIC HELPERS
   ============================================================= */
function cloneFilterMap(source) {
    const out = {};
    Object.entries(source || {}).forEach(([key, values]) => {
        out[key] = new Set(values);
    });
    return out;
}

function mergeFilterMaps(base, extra) {
    const merged = cloneFilterMap(base);
    Object.entries(extra || {}).forEach(([key, values]) => {
        if (!merged[key]) merged[key] = new Set();
        values.forEach((value) => merged[key].add(value));
    });
    return merged;
}

function getQuestionById(id) {
    return QUESTIONS.find((q) => q.id === id);
}

function getOptionByValue(question, value) {
    return question.options.find((opt) => opt.value === value);
}

function getFilterDef(key) {
    return FILTER_DEFS.find((def) => def.key === key);
}

function getFilterOptionLabel(key, value) {
    const def = getFilterDef(key);
    const option = def && def.options.find((opt) => opt.value === value);
    return option ? option.label : value;
}

function humanizeTag(tag) {
    return tag.replace(/-/g, ' ');
}

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function getProductById(id) {
    return PRODUCTS.find((product) => product.id === id);
}

/* =============================================================
   FILTER / MATCHING ENGINE
   ============================================================= */
function deriveFiltersFromAnswers(answers) {
    let derived = {};

    Object.entries(answers).forEach(([questionId, answerValue]) => {
        const question = getQuestionById(questionId);
        if (!question) return;

        const option = getOptionByValue(question, answerValue);
        if (!option) return;

        derived = mergeFilterMaps(derived, option.filters || {});
    });

    return derived;
}

function productMatchesFilters(product, filters) {
    for (const [key, selectedValues] of Object.entries(filters || {})) {
        if (!selectedValues || selectedValues.size === 0) continue;

        const productValues = product.filters[key] || [];
        const hasMatch = productValues.some((value) => selectedValues.has(value));
        if (!hasMatch) return false;
    }
    return true;
}

function filterProducts(filters) {
    return PRODUCTS.filter((product) => productMatchesFilters(product, filters));
}

function getUrlFilters() {
    const params = new URLSearchParams(window.location.search);
    const urlFilters = {};

    FILTER_DEFS.forEach((def) => {
        const values = params.getAll(def.key).filter(Boolean);
        if (values.length > 0) {
            urlFilters[def.key] = new Set(values);
        }
    });

    return urlFilters;
}

function updateUrlFromState() {
    const params = new URLSearchParams();

    Object.entries(activeFilters).forEach(([key, values]) => {
        values.forEach((value) => params.append(key, value));
    });

    const searchInput = document.getElementById('search-input');
    if (searchInput && searchInput.value.trim()) {
        params.set('search', searchInput.value.trim());
    }

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect && sortSelect.value && sortSelect.value !== 'suggested') {
        params.set('sort', sortSelect.value);
    }

    const queryString = params.toString();
    const newUrl = queryString ? `${window.location.pathname}?${queryString}` : window.location.pathname;
    window.history.replaceState(null, '', newUrl);
}

function applyUrlState() {
    const urlFilters = getUrlFilters();
    const hasUrlFilters = Object.keys(urlFilters).length > 0;

    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const params = new URLSearchParams(window.location.search);

    if (searchInput && params.has('search')) {
        searchInput.value = params.get('search') || '';
    }
    if (sortSelect && params.has('sort')) {
        sortSelect.value = params.get('sort');
    }

    const shouldShowFilterPage = hasUrlFilters || params.has('search') || params.has('sort');
    if (shouldShowFilterPage) {
        activeFilters = urlFilters;
        showFilterPage(false);
        return true;
    }

    return false;
}

function getFilteredProductsForAnswers(answers) {
    return filterProducts(deriveFiltersFromAnswers(answers));
}

function getQuestionState(question, currentAnswers) {
    const optionStates = question.options
        .map((option) => {
            const nextAnswers = { ...currentAnswers, [question.id]: option.value };
            const matchingProducts = getFilteredProductsForAnswers(nextAnswers);

            return {
                ...option,
                count: matchingProducts.length,
                matchingProducts
            };
        })
        .filter((option) => option.count > 0);

    const baseProducts = getFilteredProductsForAnswers(currentAnswers);

    if (optionStates.length === 0) {
        return {
            question,
            useful: false,
            score: -Infinity,
            optionStates: [],
            baseProducts
        };
    }

    const reducingOptions = optionStates.filter((option) => option.count < baseProducts.length);
    const maxCount = Math.max(...optionStates.map((option) => option.count));
    const useful = optionStates.length > 1 && reducingOptions.length > 0;

    const score =
        question.priority * 100 +
        (baseProducts.length - maxCount) * 10 +
        reducingOptions.length;

    return {
        question,
        useful,
        score,
        optionStates,
        baseProducts
    };
}

function chooseNextQuestion(currentAnswers) {
    if (!currentAnswers.goal) {
        return getQuestionById('goal');
    }

    const unansweredQuestions = QUESTIONS.filter((question) => !(question.id in currentAnswers));
    const questionStates = unansweredQuestions
        .map((question) => getQuestionState(question, currentAnswers))
        .filter((state) => state.useful)
        .sort((a, b) => b.score - a.score);

    if (questionStates.length === 0) {
        return null;
    }

    return questionStates[0].question;
}

function getRemainingUsefulQuestionCount(currentAnswers) {
    const unansweredQuestions = QUESTIONS.filter((question) => !(question.id in currentAnswers));
    return unansweredQuestions
        .map((question) => getQuestionState(question, currentAnswers))
        .filter((state) => state.useful).length;
}

/* =============================================================
   QUESTIONNAIRE
   ============================================================= */
function startQuestionnaire() {
    qHistory = [];
    qAnswers = {};
    qCompleted = false;
    currentQ = chooseNextQuestion(qAnswers);
    renderQuestion();
}

function renderQuestion() {
    const progressEl = document.getElementById('q-progress');
    const stepLabelEl = document.getElementById('q-step-label');
    const questionEl = document.getElementById('q-question');
    const hintEl = document.getElementById('q-hint');
    const optionsWrap = document.getElementById('q-options');
    const backBtn = document.getElementById('q-back');
    const nextBtn = document.getElementById('q-next');

    if (!currentQ) {
        finishQuestionnaire();
        return;
    }

    const state = getQuestionState(currentQ, Object.fromEntries(
        Object.entries(qAnswers).filter(([key]) => key !== currentQ.id)
    ));

    const askedCount = qHistory.length + 1;
    const estimatedTotal = askedCount + getRemainingUsefulQuestionCount(qAnswers);
    const progressPercent = estimatedTotal <= 1
        ? 0
        : Math.round(((askedCount - 1) / estimatedTotal) * 100);

    progressEl.style.width = `${progressPercent}%`;
    stepLabelEl.textContent = `Step ${askedCount} - ${currentQ.label}`;
    questionEl.textContent = currentQ.question;
    hintEl.textContent = currentQ.hint || '';

    optionsWrap.innerHTML = '';

    state.optionStates.forEach((option) => {
        const optionEl = document.createElement('div');
        const selected = qAnswers[currentQ.id] === option.value;

        optionEl.className = `q-option fade-in${selected ? ' selected' : ''}`;
        optionEl.innerHTML = `
            <span class="opt-icon">${escapeHtml(option.icon)}</span>
            <span class="opt-label">${escapeHtml(option.label)}</span>
            <span class="opt-desc">${escapeHtml(option.desc)} (${option.count} match${option.count === 1 ? '' : 'es'})</span>
        `;
        optionEl.onclick = () => selectOption(currentQ.id, option.value);
        optionsWrap.appendChild(optionEl);
    });

    backBtn.disabled = qHistory.length === 0;
    nextBtn.disabled = !qAnswers[currentQ.id];
}

function selectOption(questionId, value) {
    qAnswers[questionId] = value;
    document.querySelectorAll('.q-option').forEach((el) => el.classList.remove('selected'));

    const question = getQuestionById(questionId);
    const option = getOptionByValue(question, value);

    document.querySelectorAll('.q-option').forEach((el) => {
        const label = el.querySelector('.opt-label');
        if (label && label.textContent === option.label) {
            el.classList.add('selected');
        }
    });

    document.getElementById('q-next').disabled = false;
}

function qNext() {
    if (!currentQ) return;

    const answer = qAnswers[currentQ.id];
    if (!answer) return;

    qHistory.push({
        questionId: currentQ.id,
        answersSnapshot: { ...qAnswers }
    });

    const nextQuestion = chooseNextQuestion(qAnswers);

    if (!nextQuestion) {
        finishQuestionnaire();
        return;
    }

    currentQ = nextQuestion;
    renderQuestion();
}

function qBack() {
    if (qHistory.length === 0) return;

    const previousStep = qHistory.pop();
    qAnswers = { ...previousStep.answersSnapshot };
    currentQ = getQuestionById(previousStep.questionId);
    renderQuestion();
}

function finishQuestionnaire() {
    const derived = deriveFiltersFromAnswers(qAnswers);
    activeFilters = cloneFilterMap(derived);
    qCompleted = true;
    showFilterPage(true);
}

function skipToFilters() {
    activeFilters = {};
    qCompleted = false;
    showFilterPage(false);
}

function redoQuestionnaire() {
    document.getElementById('filter-page').style.display = 'none';
    document.getElementById('questionnaire-wrap').style.display = 'block';
    startQuestionnaire();
}

/* =============================================================
   FILTER PAGE RENDERING
   ============================================================= */
function showFilterPage(fromQuestionnaire) {
    document.getElementById('questionnaire-wrap').style.display = 'none';

    const filterPage = document.getElementById('filter-page');
    filterPage.style.display = 'block';
    filterPage.classList.add('fade-in');

    const banner = document.getElementById('q-banner');
    if (fromQuestionnaire) {
        const summaryParts = Object.entries(qAnswers).map(([questionId, answerValue]) => {
            const question = getQuestionById(questionId);
            const option = question && getOptionByValue(question, answerValue);
            return option ? option.label : null;
        }).filter(Boolean);

        banner.style.display = 'flex';
        document.getElementById('q-banner-text').innerHTML =
            `Filters pre-configured from your answers: <strong>${escapeHtml(summaryParts.join(', '))}</strong>.`;
    } else {
        banner.style.display = 'none';
    }

    buildSidebar();
    renderProducts();
    updateCompareUI();
}

function getProspectiveFilterCount(key, value) {
    const nextFilters = cloneFilterMap(activeFilters);
    if (!nextFilters[key]) nextFilters[key] = new Set();
    nextFilters[key].add(value);
    return filterProducts(nextFilters).length;
}

function buildSidebar() {
    const container = document.getElementById('filter-sidebar-content');
    container.innerHTML = '';

    FILTER_DEFS.forEach((def) => {
        const section = document.createElement('div');
        section.className = 'filter-section';
        section.dataset.key = def.key;

        const title = document.createElement('div');
        title.className = 'filter-section-title';
        title.textContent = def.label;
        title.onclick = () => section.classList.toggle('collapsed');
        section.appendChild(title);

        const items = document.createElement('div');
        items.className = 'filter-items';

        const wrap = document.createElement('div');
        wrap.className = 'filter-chip-wrap';

        def.options.forEach((opt) => {
            const isActive = activeFilters[def.key] && activeFilters[def.key].has(opt.value);
            const count = isActive ? filterProducts(activeFilters).length : getProspectiveFilterCount(def.key, opt.value);
            const isDisabled = count === 0 && !isActive;

            const chip = document.createElement('label');
            chip.className = `filter-chip${isActive ? ' active' : ''}${isDisabled ? ' disabled' : ''}`;
            chip.dataset.key = def.key;
            chip.dataset.value = opt.value;

            const isSuggested = isActive && qCompleted;
            chip.innerHTML = `
                <input type="checkbox" ${isActive ? 'checked' : ''}>
                <span class="filter-check"></span>
                <span>
                    ${escapeHtml(opt.label)}
                    ${isSuggested ? '<span class="chip-badge">Match</span>' : ''}
                </span>
                <span class="chip-count">${count}</span>
            `;

            chip.onclick = (event) => {
                event.preventDefault();
                if (isDisabled) return;
                toggleFilter(def.key, opt.value);
            };

            if (isDisabled) {
                chip.style.opacity = '0.45';
                chip.style.cursor = 'not-allowed';
            }

            wrap.appendChild(chip);
        });

        items.appendChild(wrap);
        section.appendChild(items);
        container.appendChild(section);
    });
}//

function toggleFilter(key, value) {
    const currentSet = activeFilters[key] || new Set();
    const alreadyActive = currentSet.has(value);

    if (!alreadyActive) {
        const count = getProspectiveFilterCount(key, value);
        if (count === 0) return;
    }

    if (!activeFilters[key]) activeFilters[key] = new Set();

    if (activeFilters[key].has(value)) {
        activeFilters[key].delete(value);
        if (activeFilters[key].size === 0) {
            delete activeFilters[key];
        }
    } else {
        activeFilters[key].add(value);
    }

    buildSidebar();
    renderProducts();
}

function resetFilters() {
    activeFilters = {};
    buildSidebar();
    renderProducts();
}

function getSearchFilteredProducts() {
    const searchInput = document.getElementById('search-input');
    const search = searchInput ? searchInput.value.toLowerCase().trim() : '';

    return filterProducts(activeFilters).filter((product) => {
        if (!search) return true;

        return (
            product.name.toLowerCase().includes(search) ||
            product.desc.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search) ||
            product.tags.some((tag) => tag.toLowerCase().includes(search))
        );
    });
}

function renderProducts() {
    const grid = document.getElementById('product-grid');
    const sortSelect = document.getElementById('sort-select');
    const sort = sortSelect ? sortSelect.value : 'suggested';

    let results = getSearchFilteredProducts();

    if (sort === 'suggested') {
        results = results.slice().sort((a, b) => {
            const scoreA = (a.isFeatured ? 20 : 0) + a.featuredScore - (a.isMature ? 10 : 0) - (a.isEndOfLife ? 20 : 0);
            const scoreB = (b.isFeatured ? 20 : 0) + b.featuredScore - (b.isMature ? 10 : 0) - (b.isEndOfLife ? 20 : 0);
            return scoreB - scoreA;
        });
    } else if (sort === 'new') {
        results = results.slice().sort((a, b) => {
            return ((b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)) || (b.featuredScore - a.featuredScore);
        });
    } else if (sort === 'alpha') {
        results = results.slice().sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'alpha-desc') {
        results = results.slice().sort((a, b) => b.name.localeCompare(a.name));
    }

    const hasAnyActiveFilters = Object.keys(activeFilters).length > 0;
    const recommendedProductId = qCompleted && hasAnyActiveFilters && results.length > 0
        ? results.slice().sort((a, b) => {
            const scoreA = (a.isFeatured ? 20 : 0) + a.featuredScore - (a.isMature ? 10 : 0) - (a.isEndOfLife ? 20 : 0);
            const scoreB = (b.isFeatured ? 20 : 0) + b.featuredScore - (b.isMature ? 10 : 0) - (b.isEndOfLife ? 20 : 0);
            return scoreB - scoreA;
        })[0].id
        : null;

    const pillWrap = document.getElementById('active-filters');
    pillWrap.innerHTML = '';

    Object.entries(activeFilters).forEach(([key, values]) => {
        values.forEach((value) => {
            const def = getFilterDef(key);
            const label = getFilterOptionLabel(key, value);
            if (!def || !label) return;

            const pill = document.createElement('div');
            pill.className = 'filter-pill';
            pill.innerHTML = `${escapeHtml(def.label)}: ${escapeHtml(label)} <span class="pill-x">&times;</span>`;
            pill.onclick = () => toggleFilter(key, value);
            pillWrap.appendChild(pill);
        });
    });

    document.getElementById('products-count').innerHTML =
        `Showing <strong>${results.length}</strong> of <strong>${PRODUCTS.length}</strong> products`;

    grid.innerHTML = '';

    if (results.length === 0) {
        const appliedFilters = Object.entries(activeFilters).flatMap(([key, values]) => {
            return [...values].map((value) => `${escapeHtml(getFilterOptionLabel(key, value))}`);
        });

        const suggestion = appliedFilters.length > 0
            ? `Try removing ${appliedFilters.length === 1 ? 'the ' : 'one of the '}filter${appliedFilters.length === 1 ? '' : 's'}: <strong>${appliedFilters.slice(0, 3).join(', ')}</strong>.`
            : 'Try removing some filters or resetting to see all products.';

        grid.innerHTML = `
            <div class="no-results">
                <h3>Sorry, there&apos;s nothing here.</h3>
                <p>${suggestion}</p>
            </div>
        `;
        updateCompareUI();
        return;
    }

    results.forEach((product, index) => {
        const isRecommended = product.id === recommendedProductId;
        const card = document.createElement('div');
        card.className = `product-card card-appear${isRecommended ? ' recommended' : ''}`;
        card.style.animationDelay = `${index * 0.04}s`;

        const badges = [];
        if (product.isNew) badges.push('<span class="badge badge-new">New</span>');
        if (product.isFeatured) badges.push('<span class="badge badge-suggested">Featured</span>');
        if (product.isMature) badges.push('<span class="badge badge-mature">Mature</span>');
        if (product.isEndOfLife) badges.push('<span class="badge badge-eol">End of Life</span>');
        if (isRecommended) badges.push('<span class="badge badge-top">Top Pick</span>');

        const imageContent = product.image
            ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">`
            : `<div class="card-img-placeholder"><span class="pi-icon">${escapeHtml(product.icon)}</span><span class="pi-label">${escapeHtml(product.category)}</span></div>`;

        const tags = product.tags
            .map((tag) => `<span class="card-tag">${escapeHtml(humanizeTag(tag))}</span>`)
            .join('');

        const isCompared = compareSelection.has(product.id);

        card.innerHTML = `
            <div class="card-badge-wrap">${badges.join('')}</div>
            <div class="card-img">${imageContent}</div>
            <div class="card-body">
                <div class="card-category">${escapeHtml(product.category)}</div>
                <div class="card-title">${escapeHtml(product.name)}</div>
                <div class="card-desc">${escapeHtml(product.desc)}</div>
                ${product.partNumbers && product.partNumbers.length > 0 ? `
    <details class="card-part-numbers-details">
        <summary>Part Numbers</summary>

        <div class="card-part-numbers">
            ${product.partNumbers.map(pn => `
                <div class="part-number-row">
                    <a href="${escapeHtml(pn.Link || '#')}" class="part-number-link">
                        ${escapeHtml(pn.Number)}
                    </a>

                    <span class="part-number-price">
                        $${Number(pn.Price).toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        })}
                    </span>

                    ${pn.Description ? `
                        <div class="part-number-description">
                            ${escapeHtml(pn.Description)}
                        </div>
                    ` : ''}
                </div>
            `).join('')}
        </div>
    </details>
` : ''}
                <div class="card-tags">${tags}</div>
                <div class="card-footer">
                    <a class="btn-primary" href="#">Learn More</a>
                    <button class="btn-secondary" data-product-id="${escapeHtml(product.id)}">
                        ${isCompared ? 'Remove Compare' : '+ Compare'}
                    </button>
                </div>
            </div>
        `;

        const compareBtn = card.querySelector('.btn-secondary');
        compareBtn.onclick = () => toggleCompare(product.id);

        grid.appendChild(card);
    });

    grid.querySelectorAll('details.card-part-numbers-details').forEach((details) => {
        details.open = false;
    });

    updateUrlFromState();
    updateCompareUI();
}

/* =============================================================
   COMPARE FEATURE
   The old compare button did nothing. It now supports selecting
   up to 3 products and opening a comparison modal.
   ============================================================= */
function injectCompareStyles() {
    if (document.getElementById('compare-ui-styles')) return;

    const style = document.createElement('style');
    style.id = 'compare-ui-styles';
    style.textContent = `
        #compare-tray {
            position: fixed;
            right: 24px;
            bottom: 24px;
            width: min(420px, calc(100vw - 32px));
            background: #182742;
            color: #ffffff;
            border-radius: 6px;
            box-shadow: 0 12px 32px rgba(24, 39, 66, 0.24);
            z-index: 999;
            overflow: hidden;
            display: none;
            font-family: 'Open Sans', sans-serif;
        }

        #compare-tray .tray-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 16px;
            border-bottom: 1px solid rgba(255,255,255,0.12);
        }

        #compare-tray .tray-title {
            font-family: 'Oswald', sans-serif;
            font-size: 16px;
            letter-spacing: 0.5px;
            text-transform: uppercase;
        }

        #compare-tray .tray-items {
            padding: 14px 16px 8px;
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }

        #compare-tray .tray-chip {
            background: rgba(255,255,255,0.10);
            border: 1px solid rgba(255,255,255,0.14);
            color: #ffffff;
            border-radius: 20px;
            padding: 6px 10px;
            font-size: 12px;
            cursor: pointer;
        }

        #compare-tray .tray-actions {
            display: flex;
            gap: 8px;
            padding: 12px 16px 16px;
        }

        #compare-tray button {
            border: none;
            cursor: pointer;
            border-radius: 4px;
            padding: 10px 12px;
            font-weight: 700;
        }

        #compare-tray .tray-compare {
            flex: 1;
            background: #9b8442;
            color: #ffffff;
        }

        #compare-tray .tray-clear {
            background: #ffffff;
            color: #182742;
        }

        #compare-modal {
            position: fixed;
            inset: 0;
            background: rgba(10, 16, 28, 0.68);
            z-index: 1000;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 24px;
        }

        #compare-modal .compare-panel {
            width: min(1100px, 100%);
            max-height: 90vh;
            overflow: auto;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.25);
        }

        #compare-modal .compare-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px 20px;
            background: #182742;
            color: #ffffff;
            position: sticky;
            top: 0;
        }

        #compare-modal .compare-title {
            font-family: 'Oswald', sans-serif;
            font-size: 20px;
            letter-spacing: 0.6px;
            text-transform: uppercase;
        }

        #compare-modal .compare-close {
            background: transparent;
            color: #ffffff;
            border: 1px solid rgba(255,255,255,0.35);
            padding: 8px 12px;
            cursor: pointer;
            border-radius: 4px;
        }

        #compare-modal .compare-body {
            padding: 20px;
        }

        #compare-modal table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
        }

        #compare-modal th,
        #compare-modal td {
            border: 1px solid #d7deea;
            padding: 12px;
            vertical-align: top;
            text-align: left;
            font-size: 13px;
            color: #1d2738;
        }

        #compare-modal th {
            background: #f4f6f9;
            font-family: 'Oswald', sans-serif;
            text-transform: uppercase;
            letter-spacing: 0.4px;
        }

        #compare-modal .row-label {
            width: 180px;
            background: #f9fbfd;
            font-weight: 700;
        }

        @media (max-width: 720px) {
            #compare-modal .compare-body {
                padding: 12px;
            }

            #compare-modal th,
            #compare-modal td {
                font-size: 12px;
                padding: 10px;
            }

            #compare-modal .row-label {
                width: 130px;
            }
        }
    `;
    document.head.appendChild(style);
}

function ensureCompareUI() {
    injectCompareStyles();

    if (!document.getElementById('compare-tray')) {
        const tray = document.createElement('div');
        tray.id = 'compare-tray';
        tray.innerHTML = `
            <div class="tray-head">
                <div class="tray-title">Compare Products</div>
                <div id="compare-count">0 selected</div>
            </div>
            <div class="tray-items" id="compare-items"></div>
            <div class="tray-actions">
                <button class="tray-compare" id="compare-open-btn">Compare Now</button>
                <button class="tray-clear" id="compare-clear-btn">Clear</button>
            </div>
        `;
        document.body.appendChild(tray);

        document.getElementById('compare-open-btn').onclick = openCompareModal;
        document.getElementById('compare-clear-btn').onclick = clearCompareSelection;
    }

    if (!document.getElementById('compare-modal')) {
        const modal = document.createElement('div');
        modal.id = 'compare-modal';
        modal.innerHTML = `
            <div class="compare-panel">
                <div class="compare-head">
                    <div class="compare-title">Product Comparison</div>
                    <button class="compare-close" id="compare-close-btn">Close</button>
                </div>
                <div class="compare-body" id="compare-modal-body"></div>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById('compare-close-btn').onclick = closeCompareModal;
        modal.onclick = (event) => {
            if (event.target === modal) closeCompareModal();
        };
    }
}

function toggleCompare(productId) {
    if (compareSelection.has(productId)) {
        compareSelection.delete(productId);
    } else {
        if (compareSelection.size >= 3) {
            window.alert('You can compare up to 3 products at a time.');
            return;
        }
        compareSelection.add(productId);
    }

    renderProducts();
}

function clearCompareSelection() {
    compareSelection.clear();
    closeCompareModal();
    renderProducts();
}

function updateCompareUI() {
    ensureCompareUI();

    const tray = document.getElementById('compare-tray');
    const count = document.getElementById('compare-count');
    const itemsWrap = document.getElementById('compare-items');
    const openBtn = document.getElementById('compare-open-btn');

    const selectedProducts = [...compareSelection]
        .map((id) => getProductById(id))
        .filter(Boolean);

    if (selectedProducts.length === 0) {
        tray.style.display = 'none';
        return;
    }

    tray.style.display = 'block';
    count.textContent = `${selectedProducts.length} selected`;

    itemsWrap.innerHTML = '';
    selectedProducts.forEach((product) => {
        const chip = document.createElement('button');
        chip.className = 'tray-chip';
        chip.textContent = `${product.name} x`;
        chip.onclick = () => {
            compareSelection.delete(product.id);
            renderProducts();
        };
        itemsWrap.appendChild(chip);
    });

    openBtn.disabled = selectedProducts.length < 2;
    openBtn.style.opacity = selectedProducts.length < 2 ? '0.55' : '1';
    openBtn.style.cursor = selectedProducts.length < 2 ? 'not-allowed' : 'pointer';
}

function formatProductFilterValues(product, key) {
    const values = product.filters[key] || [];
    if (values.length === 0) return 'N/A';
    return values.map((value) => getFilterOptionLabel(key, value)).join(', ');
}

function openCompareModal() {
    const selectedProducts = [...compareSelection]
        .map((id) => getProductById(id))
        .filter(Boolean);

    if (selectedProducts.length < 2) {
        window.alert('Select at least 2 products to compare.');
        return;
    }

    const rows = [
        { label: 'Category', render: (product) => product.category },
        { label: 'Description', render: (product) => product.desc },
        { label: 'Display', render: (product) => formatProductFilterValues(product, 'display') },
        { label: 'I/O', render: (product) => formatProductFilterValues(product, 'io') },
        { label: 'Connectivity', render: (product) => formatProductFilterValues(product, 'connectivity') },
        { label: 'Environment', render: (product) => formatProductFilterValues(product, 'environment') },
        { label: 'Form Factor', render: (product) => formatProductFilterValues(product, 'size') },
        { label: 'Industry', render: (product) => formatProductFilterValues(product, 'industry') },
        { label: 'Tags', render: (product) => product.tags.map(humanizeTag).join(', ') || 'N/A' },
        { label: 'New Product', render: (product) => product.isNew ? 'Yes' : 'No' },
        { label: 'Featured', render: (product) => product.isFeatured ? 'Yes' : 'No' }
    ];

    const tableHtml = `
        <table>
            <thead>
                <tr>
                    <th class="row-label">Attribute</th>
                    ${selectedProducts.map((product) => `<th>${escapeHtml(product.name)}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
                ${rows.map((row) => `
                    <tr>
                        <td class="row-label">${escapeHtml(row.label)}</td>
                        ${selectedProducts.map((product) => `<td>${escapeHtml(row.render(product))}</td>`).join('')}
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;

    document.getElementById('compare-modal-body').innerHTML = tableHtml;
    document.getElementById('compare-modal').style.display = 'flex';
}

function closeCompareModal() {
    const modal = document.getElementById('compare-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

/* =============================================================
   INIT
   ============================================================= */
ensureCompareUI();
if (!applyUrlState()) {
    startQuestionnaire();
}
