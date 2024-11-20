import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Button, CustomFormStyle, ModalStyle } from '../../../globalStyles';
import { Accordion, AccordionDetails, AccordionSummary, Modal, TextField } from '@mui/material';
import { ArrowDropDown, Edit } from '@mui/icons-material';
import { useMemo, useState } from 'react';
import Grid from '@mui/material/Grid2';
import ContractCard from '../../../components/ContractCard/ContractCard';
import useMarketplaceContract from '../../../hooks/useMarketplaceContract';
import useAIContract from '../../../hooks/useAIContract';
import { useAddress } from '@thirdweb-dev/react';
const ContractContent = ({ pathname }) => {
  const address = useAddress();
  const { AIContracts, getAIContract } = useMarketplaceContract();

  const AIContract = useMemo(() => {
    if (pathname === '/dashboard') return null;
    console.log(getAIContract(pathname.slice(1)));
    return getAIContract(pathname.slice(1));
  }, [AIContracts, pathname])

  const isOwner = useMemo(() => {
    if (!AIContract) return false;
    return AIContract.owner === address;
  }, [AIContract, address])

  const { isLoading, questions, addQuestion, updateAnswer } = useAIContract(AIContract?.oracle)
  const [questionModal, setQuestionModal] = useState(false);
  const [answerID, setAnswerID] = useState(null);

  const onAddQuestion = async (question) => {
    await addQuestion(question)
    setQuestionModal(false)
  }

  const onEditQuestion = async (questionId, answer) => {
    await updateAnswer(questionId, answer)
    setAnswerID(null)
  }

  return (
    <div style={{ padding: '30px' }}>
      {
        AIContract && isOwner &&
        (<Button
          onClick={() => { setQuestionModal(true) }}
          style={{ marginBottom: '20px' }}>
          + Add New Question
        </Button>)
      }
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 12, md: 9, lg: 9, xl: 9 }}>
          {!isLoading && (
            <>
              {
                questions.map((item, index) => (
                  <Accordion>
                    <AccordionSummary
                      expandIcon={<ArrowDropDown />}
                      aria-controls="panel2-content"
                      id="panel2-header"
                    >
                      <Typography>{index + 1}. {item.text}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>
                        {item.answer}
                      </Typography>
                      {isOwner && (<Edit
                        onClick={() => { setAnswerID(item.id) }}
                        style={{ position: 'absolute', margin: '20px', bottom: 0, right: 0 }}
                      />)
                      }
                    </AccordionDetails>
                  </Accordion>
                ))
              }
            </>
          )}
        </Grid>
        {AIContract && (<Grid size={{ xs: 12, sm: 12, md: 3, lg: 3, xl: 3 }}>
          <ContractCard data={AIContract} />
        </Grid>)}
      </Grid>
      <AddQuestionModal questionModal={questionModal} setQuestionModal={setQuestionModal} onAddQuestion={onAddQuestion} />
      <AddAnswerModal answerID={answerID} setAnswerID={setAnswerID} onEditQuestion={onEditQuestion} />
    </div>
  );
}

const AddQuestionModal = ({ questionModal, setQuestionModal, onAddQuestion }) => {
  const [question, setQuestion] = useState('');
  return (<Modal
    sx={{ zIndex: 20000 }}
    open={!!questionModal}
    onClose={() => { setQuestionModal(false) }}
    aria-labelledby="modal-modal-title"
    aria-describedby="modal-modal-description"
  >
    <Box sx={{ ...ModalStyle, backgroundColor: '#121212', borderRadius: '10px', padding: '50px', border: '2px solid white' }}>
      <TextField
        rows={2}
        multiline
        sx={{ ...CustomFormStyle, color: 'white' }}
        required id="outlined-basic"
        label="Question"
        variant="outlined"
        fullWidth
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <Button onClick={() => { onAddQuestion(question) }} style={{ width: '100%', marginTop: '30px' }}>Save</Button>
    </Box>
  </Modal>
  )
}
const AddAnswerModal = ({ answerID, setAnswerID, onEditQuestion }) => {
  const [answer, setAnswer] = useState('');
  return (<Modal
    sx={{ zIndex: 20000 }}
    open={answerID}
    onClose={() => { setAnswerID(null) }}
    aria-labelledby="modal-modal-title"
    aria-describedby="modal-modal-description"
  >
    <Box sx={{ ...ModalStyle, backgroundColor: '#121212', borderRadius: '10px', padding: '50px', border: '2px solid white' }}>
      <TextField
        rows={4}
        multiline
        sx={{ ...CustomFormStyle, color: 'white', marginTop: '30px' }}
        required id="outlined-basic"
        label="Answer"
        variant="outlined"
        fullWidth
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />
      <Button onClick={() => { onEditQuestion(answerID, answer) }} style={{ width: '100%', marginTop: '30px' }}>Save</Button>
    </Box>
  </Modal>
  )
}
export default ContractContent;