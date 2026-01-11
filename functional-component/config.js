import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supaBase_Url = "https://qyustzkskbfapkulkwbv.supabase.co";
const supaBase_API = "sb_publishable_2eT2iXnF0H8q1WGGOqePWg_6xJIZ0l6";
export const supabase = createClient(supaBase_Url, supaBase_API);
