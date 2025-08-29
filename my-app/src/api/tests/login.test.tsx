import { renderWithProviders } from "./test-utils"
import  Login    from "../components/Login"
import { screen, waitFor } from "@testing-library/dom"
import userEvent from "@testing-library/user-event";
describe('LoginForm',()=>{
    it('renders login form fields',()=>{
        renderWithProviders(<Login />)
        expect (screen.getByPlaceholderText(/email/i)).toBeInTheDocument(); 
        expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
        expect(screen.getByRole('button',{name:/log in/i})).toBeInTheDocument();
    });
    it('show validation error',async()=>{
        renderWithProviders(<Login/>)
        userEvent.click(screen.getByRole('button',{name:/log in/i}));
        expect(await screen.findAllByText(/enter/i)).toHaveLength(2);
    });
    it('log in successfully', async()=>{
        renderWithProviders(<Login />)
        userEvent.type(screen.getByPlaceholderText(/email/i),'mydheen@gmail.com');
        userEvent.type(screen.getByPlaceholderText(/password/i),'NewPwd@1');
        userEvent.click(screen.getByRole('button',{name:/log in/i}));

        await waitFor(()=>
            expect(screen.queryByText(/logging in/i)).not.toBeInTheDocument()
        )
    })

})