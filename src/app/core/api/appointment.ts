interface AppointmentStatus {
    label: string;
    value: string;
}

export interface Appointment {
    id?: string;
    code?: string;
    codigo?: string; // Pode ser um código interno único para identificação do usuário
    nome?: string;
    type ?: string;
    name?: string;
    specialty ?: string;
    date?: Date;
    patient?: string;
    reason?: string;
    patientName?: string;
    doctorName?: string;
    appointmentDate?: Date;
    doctor?: string;
    especialidade?: string;
    horario?: string;
    data?: string;
    hora?: string;
    descricao?: string; // Pode ser usado para observações ou descrição adicional sobre o usuário
    description?: string;
    email?: string;
    telefone?: string;
    status?: AppointmentStatus; // Representa o status do usuário (por exemplo, "Ativo", "Inativo")
    papel?: string; // Representa o papel do usuário (por exemplo, "Paciente", "Médico", "Admin")
    foto?: string; // URL da foto do usuário, se aplicável
    rating?: number; // Pode representar uma classificação interna, como nível de prioridade ou avaliação
}
