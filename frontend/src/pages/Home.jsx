import { useState } from "react";
import TicketsList from "../features/ticketList/TicketsList";
import AddTicketForm from "../features/ticketList/AddTicketForm";
import SelectedTodoDetails from "../features/ticketDetails/SelectedTicketDetails";

function Home() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="py-10 sm:py-16 md:py-20">
      <h1 className="mb-8 text-2xl font-semibold text-center text-slate-900">
        Приложение для учёта внутренних заявок
      </h1>

      <div className="flex justify-end px-5 mb-4">
        <button
          className="px-4 py-2 text-sm text-white transition-colors bg-blue-600 rounded-md hover:bg-blue-700"
          onClick={() => setShowForm(true)}
        >
          + Создать заявку
        </button>
      </div>

      <TicketsList />
      {showForm && <AddTicketForm onClose={() => setShowForm(false)} />}
      <SelectedTodoDetails />
    </div>
  );
}

export default Home;
