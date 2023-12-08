import React, { useEffect, useState } from 'react';
import { FiUploadCloud, FiXCircle } from 'react-icons/fi';
import { useDropzone } from 'react-dropzone';
import ImageViewer from './ImageViewer';

export default function InputFileUpload(props) {
    const { idName, onChange, isValid, required, name, value } = props;
    const [files, setFiles] = useState([]);

    const { getRootProps, getInputProps, fileRejections } = useDropzone({
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.webp'],
        },
        multiple: false,
        maxSize: 500000,
        maxFiles: 1,
        onDrop: (acceptedFiles) => {
            setFiles(
                acceptedFiles.map((file) =>
                    Object.assign(file, {
                        preview: URL.createObjectURL(file),
                    }),
                ),
            );
        },
    });

    useEffect(() => {
        onChange('image', files[0]);
    }, [files]);

    return (
        <div className='w-full flex flex-col gap-2'>
            <label htmlFor={idName} className='w-full text-center'>
                <div
                    className='border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md cursor-pointer px-6 pt-5 pb-6'
                    {...getRootProps()}
                >
                    <input {...getInputProps()} />
                    <span className='mx-auto flex justify-center'>
                        <FiUploadCloud className='text-3xl text-emerald-500' />
                    </span>
                    <p className='text-sm mt-2'>Drag your images here</p>
                    <em className='text-xs text-gray-400'>(JPEG, WEBP, PNG) </em>
                </div>
            </label>
            {files[0] ? (
                <ImageViewer file={files[0]} width='100' height='100' />
            ) : (
                value && <img src={value} alt='edittting_profile_pic' width='100' height='100' />
            )}
        </div>
    );
}
