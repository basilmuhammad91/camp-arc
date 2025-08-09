import React from 'react'

interface FormContentProps {
    heading: string;
    paragraph: string;
}

const FormContentWidget: React.FC<FormContentProps> = ({heading, paragraph}) => {
  return (
    <div>
        <div className='componentSubHeading'>{heading}</div>
        <div className='componentParagraph'>{paragraph}</div>
    </div>
  )
}

export default FormContentWidget