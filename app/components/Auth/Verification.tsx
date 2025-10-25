import { useActivationMutation } from '@/redux/features/auth/authApi';
import React, {FC, useEffect, useRef, useState} from 'react'
import {toast} from 'react-hot-toast'
import { VscWorkspaceTrusted } from 'react-icons/vsc'
import { useSelector } from 'react-redux';

interface Props {
    setRoute: (route: string) => void;
}

type VerifyNumber = {
    "0": string;
    "1": string;
    "2": string;
    "3": string;
};

const Verification: FC<Props> = ({setRoute}) => {
    const {token} = useSelector((state:any) => state.auth);
    const [activation, {isSuccess, error}] = useActivationMutation();
    const [invalidError, setInvalidError] = useState<boolean>(false);

    useEffect(() => {
        if(isSuccess){
            toast.success("Account activated successfully!");
            setRoute("Login");
        }
        if(error){
            if("data" in error){
                const errorData = error as any; 
                toast.error(errorData.data.message);
                setInvalidError(true);
            } else {
                console.log("An error occurred: ", error);
            }
        }
    }, [isSuccess, error, setRoute]);
    
    const inputRefs = [
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
    ];

    const [verifyNumber, setVerifyNumber] = useState<VerifyNumber>({
        "0": "",
        "1": "",
        "2": "",
        "3": ""
    });

    const verificationHandler = async () => {
        const verificationNumber = Object.values(verifyNumber).join("");
        if(verificationNumber.length !== 4) {
            setInvalidError(true);
            return;
        }

        await activation({
            activation_token: token,
            activation_code: verificationNumber
        });
    }

    const handleInputChange = (index: number, value: string) => {
        setInvalidError(false);
        
        // Only allow numbers
        if(value && !/^\d+$/.test(value)) {
            return;
        }

        // Convert number to key of VerifyNumber
        const key = index.toString() as keyof VerifyNumber;
        const newVerifyNumber = {
            ...verifyNumber,
            [key]: value
        };
        setVerifyNumber(newVerifyNumber);

        // Auto-focus logic
        if(value === "" && index > 0) {
            inputRefs[index - 1].current?.focus();
        } else if(value.length === 1 && index < 3) {
            inputRefs[index + 1].current?.focus();
        }
    }

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if(e.key === 'Backspace' && !verifyNumber[index.toString() as keyof VerifyNumber] && index > 0) {
            inputRefs[index - 1].current?.focus();
        }
    }

    return (
        <div className='w-full max-w-md mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 sm:p-8'>
                <h1 className='text-2xl sm:text-3xl font-Poppins font-bold text-center text-gray-900 dark:text-white'>
                    Verification
                </h1>
                
                <div className='flex justify-center my-6'>
                    <div className='w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center'>
                        <VscWorkspaceTrusted className='text-blue-600 dark:text-blue-400 text-2xl' />
                    </div>
                </div>

                <div className='space-y-6'>
                    {/* Verification Inputs */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 text-center'>
                            Enter your 4-digit verification code
                        </label>
                        
                        <div className='flex justify-center space-x-3'>
                            {[0, 1, 2, 3].map((index) => (
                                <input
                                    key={index}
                                    ref={inputRefs[index]}
                                    type="text"
                                    maxLength={1}
                                    value={verifyNumber[index.toString() as keyof VerifyNumber]}
                                    onChange={(e) => handleInputChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className={`w-14 h-14 text-center text-xl font-bold border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                                        invalidError 
                                            ? 'border-red-500 shake' 
                                            : 'border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white'
                                    }`}
                                />
                            ))}
                        </div>
                        
                        {invalidError && (
                            <p className="text-red-500 text-sm text-center mt-3">
                                Please enter a valid 4-digit code
                            </p>
                        )}
                    </div>

                    {/* Verify Button */}
                    <button
                        onClick={verificationHandler}
                        className='w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-Poppins font-medium text-sm sm:text-base transition-colors duration-300'
                    >
                        Verify OTP
                    </button>

                    {/* Back to Login */}
                    <div className='text-center'>
                        <button
                            onClick={() => setRoute("Login")}
                            className='text-blue-600 hover:text-blue-700 font-medium text-sm sm:text-base transition-colors duration-300'
                        >
                            Back to Login
                        </button>
                    </div>

                    {/* Resend Code */}
                    <div className='text-center'>
                        <span className='text-gray-600 dark:text-gray-400 text-sm'>
                            Didn't receive code?{' '}
                            <button className='text-blue-600 hover:text-blue-700 font-medium'>
                                Resend
                            </button>
                        </span>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .shake {
                    animation: shake 0.5s ease-in-out;
                }
                
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
            `}</style>
        </div>
    )
}

export default Verification