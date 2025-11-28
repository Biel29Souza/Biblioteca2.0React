import styles from './relatorios.module.css';

const AcoesRelatorio = () => {
  const atualizar = () => {
    alert('Funcionalidade de edição ainda não implementada');
    console.log('Atualizar clicado');
    // TODO: implementar lógica de atualizar relatório
    // Exemplo:
    // relatorioService.atualizarRelatorio(tipoRelatorio, mes, ano)
  };

  const exportar = () => {
    alert('Funcionalidade de edição ainda não implementada');
    console.log('Exportar clicado');
    // TODO: implementar lógica de exportar relatório
    // Exemplo:
    // relatorioService.exportarRelatorio(tipoRelatorio, mes, ano)
  };

  return (
    <div className={styles.acoesContainer}>
      <button onClick={atualizar} className={styles.btnAtualizar}>
        Atualizar 🔄
      </button>
      <button onClick={exportar} className={styles.btnExportar}>
        Exportar 📤
      </button>
    </div>
  );
};

export default AcoesRelatorio;