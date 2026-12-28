import { useCommonQuestions } from './helper';
import { Item, List } from './styled';

export function CommonQuestions() {
  const questions = useCommonQuestions();
  return (
    <List>
      {questions.map(({ key, question, answer }) => (
        <Item key={key}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </Item>
      ))}
    </List>
  );
}
