import Box from '@mui/material/Box';
import { AppProvider } from '@toolpad/core/AppProvider';
import { DashboardLayout } from '@toolpad/core/DashboardLayout';
import { useDemoRouter } from '@toolpad/core/internal';
import { Button, ModalStyle } from '../../globalStyles';
import { useEffect, useMemo, useState } from 'react';
import { ContractContent, DashboardContract } from '../../components';
import { Modal } from '@mui/material';
import useMarketplaceContract from '../../hooks/useMarketplaceContract';
import { styledString } from '../../utils';

const Dashboard = (props) => {
  const { window } = props;

  const { AIContracts } = useMarketplaceContract();

  const navigations = useMemo(() => {
    return AIContracts.map((AIContract) => ({
      segment: AIContract.oracle,
      title: styledString(AIContract.oracle, 15),
    }))
  }, [AIContracts])


  const router = useDemoRouter('/dashboard');
  const [newContractModal, setNewContractModal] = useState(false);

  // Remove this const when copying and pasting into your project.
  const demoWindow = window !== undefined ? window() : undefined;

  return (
    // preview-start
    <AppProvider
      navigation={navigations}
      branding={{
        logo: <Button fontbig onClick={() => { setNewContractModal(true) }}> + Add New Contract</Button>,
        title: '',
      }}
      router={router}
      window={demoWindow}
    >
      <DashboardLayout>
        <ContractContent pathname={router.pathname} />
      </DashboardLayout>
      <Modal
        sx={{ zIndex: 20000 }}
        open={newContractModal}
        onClose={() => { setNewContractModal(false) }}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={ModalStyle}>
          <DashboardContract onClose={() => { setNewContractModal(false) }} />
        </Box>
      </Modal>
    </AppProvider>
    // preview-end
  );
}
export default Dashboard;