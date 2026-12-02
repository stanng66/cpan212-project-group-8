'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import styles from '../createNote.module.css';

export default function CreateNotebookPage() {
    const router = useRouter();

    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [authChecking, setAuthChecking] = useState(true);

    useEffect(() => {
        const checkAuthentication = async () => {
            try {
                const response = await fetch('/api/auth/me', {
                    method: 'GET',
                    credentials: 'include'
                });

                if (response.status === 401) {
                    router.replace('/login');
                    return;
                }

                if (!response.ok) {
                    setError('Unable to verify your login. Please try again.');
                    setAuthChecking(false);
                    return;
                }
                setAuthChecking(false);

            } catch (error) {
                setError('Unable to check authentication.');
            }
        };

        checkAuthentication();
    }, [router]);

    const submit = async (event) => {
        event.preventDefault();

        setError('');
        setLoading(true);

        try {
            const response = await fetch('/api/notebook', {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title,
                    location,
                    content,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    typeof data.error === 'string'
                        ? data.error
                        : data.error?.message || 'Failed to create notebook entry.'
                );
            }

            router.push('/notebook');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (authChecking) {
        return <p>Checking authentication...</p>;
    }

    if (error && !loading) {
        return <p className="auth-error">{error}</p>;
    }

    return (
        <div className={styles.notebookPage}>
<div className={styles.leftPage}>
                <div className={styles.titleLocationContainer}>

                    <div>
                        

                        <textarea
                        className={styles.titleInput}
                            placeholder="Enter Title Here"
                            id="title"
                            type="text"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            required
                        />

                        <div className={styles.titleLocation}>
                            <h2 className={styles.title}>Location</h2>

                            <div className={styles.locationOptions}>
                                <label>
                                    <input
                                        type="radio"
                                        name="location"
                                        value="Gallery 107"
                                        checked={location === 'Gallery 107'}
                                        onChange={(event) => setLocation(event.target.value)}
                                        required
                                    />
                                    Gallery 107
                                </label>

                                <label>
                                    <input
                                        type="radio"
                                        name="location"
                                        value="Gallery 143"
                                        checked={location === 'Gallery 143'}
                                        onChange={(event) => setLocation(event.target.value)}
                                    />
                                    Gallery 143
                                </label>

                                <label>
                                    <input
                                        type="radio"
                                        name="location"
                                        value="Gallery 206"
                                        checked={location === 'Gallery 206'}
                                        onChange={(event) => setLocation(event.target.value)}
                                    />
                                    Gallery 206
                                </label>

                                <label>
                                    <input
                                        type="radio"
                                        name="location"
                                        value="Gallery 272"
                                        checked={location === 'Gallery 272'}
                                        onChange={(event) => setLocation(event.target.value)}
                                    />
                                    Gallery 272
                                </label>

                            </div>
                            

                        </div>
                        <div className={styles.museumLogo}></div>

                    </div>



                </div>
</div>
<div className={styles.pageLine}></div>
<div className={styles.rightPage}>

                <form onSubmit={submit}>
                    <div className={styles.textSpace}>

                        <h1 className={styles.entryTitle}>Detective Notebook</h1>

                        <textarea rows="13" cols="60"
                            id="content"
                            value={content}
                            onChange={(event) => setContent(event.target.value)}
                            placeholder="Write your investigation notes here..."
                            required
                            
                        />
                    
                    </div>

            {error && <p>{error}</p>}
                            <button className={styles.submitButton} type="submit" disabled={loading}>
                {loading ? 'Saving To Notebook...' : '+ Add Note to Notebook '}
            </button>
            </form>
</div>



        </div>
    );
}