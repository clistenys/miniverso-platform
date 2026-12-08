import {createClientFromRequest} from 'npm:@base44/sdk@0.8.64';
import {atender} from './runtime.js';
export default (request:Request)=>atender(request,createClientFromRequest(request));
