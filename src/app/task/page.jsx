import React from 'react';
import { getTask } from '../lib/task';
import TaskCard from '@/component/TaskCard';

const page = async() => {
    let tasks=await getTask()
    return (
        <div>
           tasks: {tasks.length}
           <div className='grid grid-cols-3 gap-4 container mx-auto mt-4 '>
            {
            tasks.map(task=><TaskCard key={task.id} task={task}></TaskCard>)
           }
           </div>
        </div>
    );
};

export default page;