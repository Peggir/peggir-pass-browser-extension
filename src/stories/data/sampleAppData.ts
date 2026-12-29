import type {AppData} from "@lib/useAppData";
import {sampleLogos, sampleLogo2, sampleLogo3, sampleLogo4, sampleLogo5, sampleLogo6} from "./sampleLogos";

const sampleAppData: AppData = {
    projects: [
        {
            id: "01a2b3ee-86d3-722c-a70d-5bbdc5c498c2",
            name: "Webshop",
            iconSvg: sampleLogos,
            detections: [
                {
                    id: "01a2b3ee-60b8-7549-b021-6fa1e65ffefd",
                    mode: "title-contains",
                    value: "Webshop",
                },
                {
                    id: "01a2b3ee-60b8-7549-b021-6fa1e65ffefe",
                    mode: "url-contains",
                    value: "webshop.example.com",
                },
            ],
            items: [
                {
                    type: "login",
                    id: "01a2b3ee-86d3-722c-a70d-5d083430325d",
                    name: "Admin",
                    username: "admin@example.com",
                    password: "test-admin-123",
                    note: "Admin account",
                },
                {
                    type: "login",
                    id: "01a2b3ee-86d3-722c-a70d-62e070104da6",
                    name: "Customer",
                    username: "customer@example.com",
                    password: "test-customer-123",
                    note: "",
                },
            ],
        },
        {
            id: "01a2b3ee-d7d8-70bb-a077-21e0936cc7f8",
            name: "Customer portal",
            iconSvg: null,
            detections: [
                {
                    id: "01a2b3ee-d7d8-70bb-a077-0000000000d1",
                    mode: "url-contains",
                    value: "portal.example.com",
                },
            ],
            items: [
                {
                    type: "login",
                    id: "01a2b3ee-d7d8-70bb-a077-1ce6cb538b10",
                    name: "User",
                    username: "user@example.com",
                    password: "test-user-123",
                    note: "",
                },
            ],
        },
        {
            id: "01a2b3f0-d969-77dc-b9bc-5eb2599e34a6",
            name: "Dashboard",
            iconSvg: null,
            detections: [],
            items: [],
        },
        {
            id: "01a2b400-0001-7000-8000-000000000001",
            name: "Booking system",
            iconSvg: sampleLogo2,
            detections: [
                {
                    id: "01a2b400-0001-7000-8000-0000000000d1",
                    mode: "title-contains",
                    value: "Booking",
                },
            ],
            items: [
                {
                    type: "login",
                    id: "01a2b400-0001-7000-8000-000000000011",
                    name: "Receptionist",
                    username: "reception@example.com",
                    password: "test-reception-123",
                    note: "Can create and cancel bookings",
                },
                {
                    type: "login",
                    id: "01a2b400-0001-7000-8000-000000000012",
                    name: "Guest",
                    username: "guest@example.com",
                    password: "test-guest-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0001-7000-8000-000000000013",
                    name: "Manager",
                    username: "booking.manager@example.com",
                    password: "test-manager-123",
                    note: "",
                },
            ],
        },
        {
            id: "01a2b400-0002-7000-8000-000000000001",
            name: "CMS",
            iconSvg: sampleLogo3,
            detections: [
                {
                    id: "01a2b400-0002-7000-8000-0000000000d1",
                    mode: "url-contains",
                    value: "cms.example.com/admin",
                },
            ],
            items: [
                {
                    type: "login",
                    id: "01a2b400-0002-7000-8000-000000000011",
                    name: "Editor",
                    username: "editor",
                    password: "test-editor-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0002-7000-8000-000000000012",
                    name: "Author",
                    username: "author",
                    password: "test-author-123",
                    note: "Cannot publish",
                },
            ],
        },
        {
            id: "01a2b400-0003-7000-8000-000000000001",
            name: "HR platform",
            iconSvg: null,
            detections: [],
            items: [
                {
                    type: "login",
                    id: "01a2b400-0003-7000-8000-000000000011",
                    name: "Employee",
                    username: "employee@example.com",
                    password: "test-employee-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0003-7000-8000-000000000012",
                    name: "HR manager",
                    username: "hr@example.com",
                    password: "test-hr-123",
                    note: "",
                },
            ],
        },
        {
            id: "01a2b400-0004-7000-8000-000000000001",
            name: "Invoicing",
            iconSvg: sampleLogo4,
            detections: [
                {
                    id: "01a2b400-0004-7000-8000-0000000000d1",
                    mode: "title-regex",
                    value: "^Invoic(e|ing)",
                },
                {
                    id: "01a2b400-0004-7000-8000-0000000000d2",
                    mode: "url-contains",
                    value: "invoicing.example.com",
                },
            ],
            items: [
                {
                    type: "login",
                    id: "01a2b400-0004-7000-8000-000000000011",
                    name: "Accountant",
                    username: "accountant@example.com",
                    password: "test-accountant-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0004-7000-8000-000000000012",
                    name: "Read-only user",
                    username: "readonly@example.com",
                    password: "test-readonly-123",
                    note: "",
                },
            ],
        },
        {
            id: "01a2b400-0005-7000-8000-000000000001",
            name: "Learning environment",
            iconSvg: null,
            detections: [
                {
                    id: "01a2b400-0005-7000-8000-0000000000d1",
                    mode: "url-contains",
                    value: "learn.example.com",
                },
                {
                    id: "01a2b400-0005-7000-8000-0000000000d2",
                    mode: "title-contains",
                    value: "Learning",
                },
                {
                    id: "01a2b400-0005-7000-8000-0000000000d3",
                    mode: "title-regex",
                    value: "(course|lesson) \\d+",
                },
            ],
            items: [
                {
                    type: "login",
                    id: "01a2b400-0005-7000-8000-000000000011",
                    name: "Student",
                    username: "student@example.com",
                    password: "test-student-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0005-7000-8000-000000000012",
                    name: "Teacher",
                    username: "teacher@example.com",
                    password: "test-teacher-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0005-7000-8000-000000000013",
                    name: "Student with extra permissions",
                    username: "student.with.a.very.long.address@subdomain.example.com",
                    password: "test-long-123",
                    note: "Useful for testing long text",
                },
            ],
        },
        {
            id: "01a2b400-0006-7000-8000-000000000001",
            name: "Restaurant ordering",
            iconSvg: sampleLogo5,
            detections: [
                {
                    id: "01a2b400-0006-7000-8000-0000000000d1",
                    mode: "url-contains",
                    value: "localhost:5173",
                },
                {
                    id: "01a2b400-0006-7000-8000-0000000000d2",
                    mode: "url-contains",
                    value: "ordering.example.com",
                },
            ],
            items: [
                {
                    type: "login",
                    id: "01a2b400-0006-7000-8000-000000000011",
                    name: "Kitchen",
                    username: "kitchen@example.com",
                    password: "test-kitchen-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0006-7000-8000-000000000012",
                    name: "Delivery driver",
                    username: "driver@example.com",
                    password: "test-driver-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0006-7000-8000-000000000013",
                    name: "Owner",
                    username: "owner@example.com",
                    password: "test-owner-123",
                    note: "Access to all locations",
                },
            ],
        },
        {
            id: "01a2b400-0007-7000-8000-000000000001",
            name: "Staging environment for the internal reporting tool",
            iconSvg: null,
            detections: [
                {
                    id: "01a2b400-0007-7000-8000-0000000000d1",
                    mode: "url-contains",
                    value: "staging.reporting.internal.example.com/dashboard/overview?environment=staging",
                },
            ],
            items: [
                {
                    type: "login",
                    id: "01a2b400-0007-7000-8000-000000000011",
                    name: "Analyst",
                    username: "analyst@example.com",
                    password: "test-analyst-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0007-7000-8000-000000000012",
                    name: "Viewer",
                    username: "viewer@example.com",
                    password: "test-viewer-123",
                    note: "",
                },
            ],
        },
        {
            id: "01a2b400-0008-7000-8000-000000000001",
            name: "Support desk",
            iconSvg: sampleLogo6,
            detections: [
                {
                    id: "01a2b400-0008-7000-8000-0000000000d1",
                    mode: "url-contains",
                    value: "/support/login",
                },
            ],
            items: [
                {
                    type: "login",
                    id: "01a2b400-0008-7000-8000-000000000011",
                    name: "Agent",
                    username: "agent@example.com",
                    password: "test-agent-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0008-7000-8000-000000000012",
                    name: "Supervisor",
                    username: "supervisor@example.com",
                    password: "test-supervisor-123",
                    note: "",
                },
            ],
        },
        {
            id: "01a2b400-0009-7000-8000-000000000001",
            name: "Warehouse",
            iconSvg: null,
            detections: [],
            items: [
                {
                    type: "login",
                    id: "01a2b400-0009-7000-8000-000000000011",
                    name: "Order picker",
                    username: "picker@example.com",
                    password: "test-picker-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0009-7000-8000-000000000012",
                    name: "Planner",
                    username: "planner@example.com",
                    password: "test-planner-123",
                    note: "",
                },
                {
                    type: "login",
                    id: "01a2b400-0009-7000-8000-000000000013",
                    name: "Scanner device",
                    username: "scanner-01",
                    password: "test-scanner-123",
                    note: "Shared handheld scanner",
                },
            ],
        },
    ],
    settings: {},
};

export default sampleAppData;