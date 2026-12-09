import React from 'react'
import {useEffect, useCallback, useState} from 'react'
import {
  useGoogleReCaptcha
} from 'react-google-recaptcha-v3';

import styles from './styles/ContactForm.module.css';
import { FormStatus } from '../../utils/FormResponse';

/* 
https://www.npmjs.com/package/react-google-recaptcha-v3
https://www.techomoro.com/how-to-add-google-recaptcha-v3-in-a-next-js-form/
https://nextjs.org/docs/guides/building-forms
*/

const ContactForm = () => {
    const { executeRecaptcha } = useGoogleReCaptcha();
    const [ captchaToken, setCaptchaToken ] = useState('');
    const [ formStatus, setFormStatus ] = useState(FormStatus.unsent)

    const handleReCaptchaVerify = useCallback(async () => {
        if (!executeRecaptcha) {
        // recaptcha not yet available
        return;
        }

        const token = await executeRecaptcha('yourAction'); // TODO: fix this stub?
        setCaptchaToken(token);
    }, [executeRecaptcha]);

    // trigger the verification as soon as the component is loaded
    useEffect(() => {
        handleReCaptchaVerify();
    }, [handleReCaptchaVerify]);

    const handleSubmit = async (event: React.ChangeEvent<any>) => {
        event.preventDefault();
        window.open(
            'https://docs.google.com/forms/d/e/1FAIpQLSdZepdrMH7g8EG80GMUuduPMBe7Zhw5cCajtf3voNcGbI2IQQ/viewform?usp=dialog', 
            '_blank'
        );
    };

    return (
        <div className={styles.wrapper}>
            { formStatus == FormStatus.unsent &&
                <form className={styles.contactForm} onSubmit={handleSubmit}>
                    <div className={styles.noForm}>
                        <label htmlFor='contactName' className={styles.textContainer}>
                            <span>Your Name:</span>
                            <input type='text' id='contactName' name='contactName' />
                        </label>
                        <label htmlFor='contactEmail' className={styles.textContainer}>
                            <span>Your Email Address:</span>
                            <input 
                                type='text' 
                                id='contactEmail' 
                                name='contactEmail' 
                            />
                        </label>
                        <label htmlFor='subject' className={styles.textContainer}>
                            <span>Subject (optional):</span>
                            <input type='text' id='subject' name='subject' />
                        </label>
                        <label htmlFor='message' className={styles.textAreaContainer}>
                            <div className={styles.textAreaDiv}>Message:</div>
                            <div className='growWrap'>
                                <textarea id='message' name='message' >
                                </textarea>
                            </div>
                        </label>
                    </div>
                    <div className={styles.buttonContainer}>
                        <button type='submit' className='reset'>Contact Me</button>
                    </div>
                    <input type='hidden' name='captchaToken' value={captchaToken} />
                </form>
            }
            { formStatus == FormStatus.success && 
                <div className={styles.resultMessage}>Thank you for your message.</div>
            }
            { formStatus == FormStatus.bot && 
                <div className={styles.resultMessage}>Thank you for getting in touch with me.</div>
            }
            { formStatus == FormStatus.fail && 
                <div className={styles.resultMessage}>We encountered an error. Please try again later.</div>
            }
        </div>
    );
};

export default ContactForm;
