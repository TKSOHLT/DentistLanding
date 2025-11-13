import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, ChevronLeft, ChevronRight } from "lucide-react";

export default function DateTimePicker() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const openDialog = () => setIsOpen(true);
    const closeDialog = () => {
        setIsOpen(false);
        setSelectedDate(null);
        setSelectedTime(null);
    };

    const confirmAppointment = () => {
        if (selectedDate && selectedTime) {
            closeDialog();
        }
    };

    // Generar días del mes
    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];
        
        // Días vacíos al inicio
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }
        
        // Días del mes
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(new Date(year, month, i));
        }
        
        return days;
    };

    // Horarios disponibles
    const timeSlots = [
        "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
        "12:00", "12:30", "14:00", "14:30", "15:00", "15:30",
        "16:00", "16:30", "17:00", "17:30", "18:00"
    ];

    const days = getDaysInMonth(currentMonth);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const monthNames = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

    const previousMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    };

    const nextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    };

    const isSameDay = (date1, date2) => {
        if (!date1 || !date2) return false;
        return date1.toDateString() === date2.toDateString();
    };

    const isPastDate = (date) => {
        if (!date) return false;
        return date < today;
    };

    return (
        <>
            <button
                onClick={openDialog}
                className="select-none text-start w-full h-[50px] p-3 border border-[0.1px] border-[#2C2C2C] rounded-full hover:bg-[#2C2C2C] hover:text-white transition-all duration-200 flex items-center gap-2"
            >
                <Calendar size={20} />
                <span>
                    {selectedDate && selectedTime 
                        ? `${selectedDate.toLocaleDateString('es-MX')} - ${selectedTime}`
                        : "Fecha y hora"
                    }
                </span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed inset-0 z-[999] grid h-screen w-screen place-items-center bg-black bg-opacity-60 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.1 }}
                        onClick={closeDialog}
                    >
                        <motion.div
                            className="relative m-4 w-[90%] md:w-[700px] max-h-[90vh] overflow-y-auto rounded-lg bg-white font-sans text-base font-light leading-relaxed text-blue-gray-500 antialiased shadow-2xl"
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            transition={{ duration: 0.1 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center p-4 font-sans text-2xl antialiased font-semibold leading-snug shrink-0 text-blue-gray-900">
                                Elige la fecha y hora para tu cita
                            </div>

                            <div className="relative p-4 font-sans text-base antialiased font-light leading-relaxed border-t border-b border-t-blue-gray-100 border-b-blue-gray-100 text-blue-gray-500">
                                {/* Calendario */}
                                <div className="mb-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <button
                                            onClick={previousMonth}
                                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                        >
                                            <ChevronLeft size={20} />
                                        </button>
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                                        </h3>
                                        <button
                                            onClick={nextMonth}
                                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                        >
                                            <ChevronRight size={20} />
                                        </button>
                                    </div>

                                    {/* Días de la semana */}
                                    <div className="grid grid-cols-7 gap-2 mb-2">
                                        {dayNames.map((day) => (
                                            <div
                                                key={day}
                                                className="text-center text-sm font-semibold text-gray-600 py-2"
                                            >
                                                {day}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Días del mes */}
                                    <div className="grid grid-cols-7 gap-2">
                                        {days.map((day, index) => (
                                            <button
                                                key={index}
                                                onClick={() => day && !isPastDate(day) && setSelectedDate(day)}
                                                disabled={!day || isPastDate(day)}
                                                className={`
                                                    aspect-square p-2 rounded-lg text-sm transition-all duration-200
                                                    ${!day ? "invisible" : ""}
                                                    ${isPastDate(day) ? "text-gray-300 cursor-not-allowed" : "hover:bg-gray-100"}
                                                    ${isSameDay(day, selectedDate) 
                                                        ? "bg-[#2C2C2C] text-white hover:bg-[#1C1C1C]" 
                                                        : "text-gray-900"
                                                    }
                                                    ${isSameDay(day, today) && !isSameDay(day, selectedDate)
                                                        ? "border-2 border-[#2C2C2C]"
                                                        : ""
                                                    }
                                                `}
                                            >
                                                {day && day.getDate()}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Horarios */}
                                {selectedDate && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <div className="flex items-center gap-2 mb-3">
                                            <Clock size={18} className="text-gray-600" />
                                            <h4 className="text-lg font-semibold text-gray-900">
                                                Selecciona un horario
                                            </h4>
                                        </div>
                                        <div className="grid grid-cols-4 gap-2 max-h-[200px] overflow-y-auto p-1">
                                            {timeSlots.map((time) => (
                                                <button
                                                    key={time}
                                                    onClick={() => setSelectedTime(time)}
                                                    className={`
                                                        p-3 rounded-lg text-sm font-medium transition-all duration-200
                                                        ${selectedTime === time
                                                            ? "bg-[#2C2C2C] text-white"
                                                            : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                                                        }
                                                    `}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {!selectedDate && (
                                    <div className="text-center text-gray-400 py-4">
                                        Selecciona una fecha para ver los horarios disponibles
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center justify-end p-4 shrink-0 text-blue-gray-500 gap-2">
                                <button
                                    onClick={closeDialog}
                                    className="px-6 py-3 font-sans text-xs font-bold text-red-500 uppercase transition-all rounded-lg hover:bg-red-500/10 active:bg-red-500/30"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={confirmAppointment}
                                    disabled={!selectedDate || !selectedTime}
                                    className="rounded-lg bg-gradient-to-tr from-green-600 to-green-400 py-3 px-6 font-sans text-xs font-bold uppercase text-white shadow-md shadow-green-500/20 transition-all hover:shadow-lg hover:shadow-green-500/40 active:opacity-[0.85] disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                                >
                                    Confirmar
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}