import { fireEvent, render,screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event";
import App from "../src/App"
window.alert = jest.fn();
describe('Home page - App component',()=>{
  test("UI - Home Page Element check",()=>{
    render(<App/>);
    const input  = screen.getByRole('textbox');
    const Header = screen.getByText('TODO LIST');
    const Label  = screen.getByText('Add todo:');
    const Button = screen.getByTestId('Add');
    expect(input).toBeInTheDocument();
    expect(Header).toBeInTheDocument();
    expect(Label).toBeInTheDocument();
    expect(Button).toBeInTheDocument();
  })

  test("Home page - App component Elevent",async()=> {
      render(<App />);
  const user = userEvent.setup();
  const input = screen.getByRole("textbox");
  const button = screen.getByTestId("Add");
  await user.type(input, "Buy milk");
  await user.click(button);
  const data = screen.getByText("Buy milk");
  expect(data).toBeInTheDocument();
  const checkbox = screen.getByRole("checkbox");
  expect(checkbox).toBeInTheDocument()
  });
});


describe("Listist- functionality check",()=> {
  test("Delete Todo", async()=> {
    render(<App/>);
    const user = userEvent.setup();
    const input = screen.getByRole("textbox");
    const button = screen.getByTestId("Add")
    await user.type(input, "Buy milk");
    await user.click(button);
    const data = screen.getByText("Buy milk");
    expect(data).toBeInTheDocument();
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toBeInTheDocument()
    const Deletebutton = screen.getByRole("button", { name: /-/i });
    expect(Deletebutton).toBeInTheDocument()
    window.confirm = await jest.fn(() => true);
    await user.click(Deletebutton);
    expect(screen.queryByText("Buy milk")).not.toBeInTheDocument();
    expect(Deletebutton).not.toBeInTheDocument();
    expect(checkbox).not.toBeInTheDocument();
  }); 

  test("Complete and uncomplete Status",async ()=>{
    render(<App/>);
    const user = userEvent.setup();
    const input = screen.getByRole("textbox");
    const button = screen.getByTestId("Add")
    await user.type(input, "Buy milk");
    await user.click(button);
    const data = screen.getByText("Buy milk");
    expect(data).toBeInTheDocument();
    const checkbox = screen.getAllByRole('checkbox');
    expect(checkbox[0]).not.toBeChecked();
    await user.click(checkbox[0]);
    expect(checkbox[0]).toBeChecked();
    await user.click(checkbox[0]);
    expect(checkbox[0]).not.toBeChecked();
  })
})
