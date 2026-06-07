import React from 'react';
import { User, Settings, Clock, CreditCard, ChevronRight, LogOut } from 'lucide-react';

const Profile = () => {
  const menuItems = [
    { icon: Clock, label: 'Meus Pedidos' },
    { icon: CreditCard, label: 'Pagamento' },
    { icon: Settings, label: 'Configurações' },
  ];

  return (
    <div className="page-content">
      <div style={{ padding: '2rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--color-border)' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
          <User size={32} />
        </div>
        <div>
          <h2 style={{ marginBottom: '0.25rem' }}>Usuário Vegano</h2>
          <p className="text-muted text-sm">usuario.vegano@email.com</p>
        </div>
      </div>

      <div style={{ padding: '1rem 0' }}>
        {menuItems.map((item, index) => (
          <div key={index} style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <item.icon size={20} className="text-muted" />
              <span className="font-semibold">{item.label}</span>
            </div>
            <ChevronRight size={20} className="text-muted" />
          </div>
        ))}
        
        <div style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', color: 'var(--color-status-closed)', marginTop: '2rem' }}>
          <LogOut size={20} />
          <span className="font-semibold">Sair da conta</span>
        </div>
      </div>
    </div>
  );
};

export default Profile;
