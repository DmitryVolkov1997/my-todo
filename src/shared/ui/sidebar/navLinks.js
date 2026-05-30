import {FaList, FaRegCalendarAlt, FaRegCheckSquare} from "react-icons/fa";

export const navLinks = [
    {
        id: crypto.randomUUID() ?? new Date().toString(),
        to: '/',
        label: 'All Tasks',
        icon: FaList
    },
    {
        id: crypto.randomUUID() ?? new Date().toString(),
        to: '/tasks/today',
        label: 'Today',
        icon: FaRegCalendarAlt
    },
    {
        id: crypto.randomUUID() ?? new Date().toString(),
        to: '/tasks/completed',
        label: 'Completed',
        icon: FaRegCheckSquare
    }
]