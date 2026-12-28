import {useId, useState} from "react";
import {FormProvider, useForm, useWatch} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {FormattedMessage, useIntl} from "react-intl";
import {useNavigate} from "react-router";
import {itemFormSchema, type ItemFormValues, loginItemMaxLengths, type SecretItem, toItemFormValues} from "@data/items";
import upsertItem from "@lib/upsertItem";
import {useAppData} from "@lib/useAppData";
import {Button} from "@ui/button";
import {DialogClose, DialogFooter} from "@ui/dialog";
import {Field, FieldError, FieldGroup} from "@ui/field";
import {Input} from "@ui/input";
import {ScrollArea} from "@ui/scroll-area";
import EditProjectModal from "@components/widgets/edit/project/EditProjectModal";
import ItemPasswordField from "./ItemPasswordField";
import ItemProjectField from "./ItemProjectField";
import ItemNoteField from "./ItemNoteField";
import FormLabel from "@components/widgets/form/FormLabel";

type Props = {
    item?: SecretItem;
    projectId: string | null;
    onSaved: () => void;
};

const ItemForm = ({item, projectId, onSaved}: Props) => {
    const intl = useIntl();
    const navigate = useNavigate();
    const fieldId = useId();
    const [showNewProject, setShowNewProject] = useState(false);
    const {projectsAll, updateData} = useAppData();
    const onlyProjectId = projectsAll.length === 1 ? projectsAll[0]?.id : undefined;
    const form = useForm<ItemFormValues>({
        resolver: zodResolver(itemFormSchema(intl)),
        defaultValues: toItemFormValues(projectId ?? onlyProjectId ?? "", item),
    });
    const {errors, isSubmitting} = form.formState;
    const name = useWatch({control: form.control, name: "name"});
    const username = useWatch({control: form.control, name: "username"});
    const save = async ({projectId: targetProjectId, ...values}: ItemFormValues) => {
        const savedItem: SecretItem = {
            id: item?.id ?? crypto.randomUUID(),
            type: "login",
            ...values,
        };

        try {
            await updateData((current) => ({
                ...current,
                projects: upsertItem(current.projects, targetProjectId, savedItem),
            }));
            onSaved();
            void navigate(`/item/${savedItem.id}`);
        } catch {
            form.setError(
                "root",
                {message: intl.formatMessage({id: "cannot-save-item"})},
            );
        }
    };

    return (
        <FormProvider {...form}>
            <form
                className={"flex min-h-0 flex-col gap-4"}
                onSubmit={form.handleSubmit(save)}
                noValidate
            >
                <ScrollArea className={"-mx-4 flex min-h-0 flex-col"}>
                    <FieldGroup className={"gap-5 px-4 py-1"}>
                        <ItemProjectField onCreateProject={() => setShowNewProject(true)}/>

                        <Field data-invalid={!!errors.name}>
                            <FormLabel
                                htmlFor={`${fieldId}-name`}
                                tip={
                                    <FormattedMessage
                                        id={"character-count"}
                                        values={{count: name.length, max: loginItemMaxLengths.name}}
                                    />
                                }
                            >
                                <FormattedMessage id={"name"}/>
                            </FormLabel>
                            <Input
                                {...form.register("name")}
                                id={`${fieldId}-name`}
                                placeholder={intl.formatMessage({id: "item-name.placeholder"})}
                                autoComplete="off"
                                maxLength={loginItemMaxLengths.name}
                                aria-invalid={!!errors.name}
                                aria-describedby={`${fieldId}-name-error`}
                            />
                            <FieldError
                                id={`${fieldId}-name-error`}
                                errors={[errors.name]}
                            />
                        </Field>

                        <div className={"w-full grid grid-cols-2 gap-4"}>
                            <Field data-invalid={!!errors.username}>
                                <FormLabel
                                    htmlFor={`${fieldId}-username`}
                                    tip={
                                        <FormattedMessage
                                            id={"character-count"}
                                            values={{count: username.length, max: loginItemMaxLengths.username}}
                                        />
                                    }
                                >
                                    <FormattedMessage id={"username"}/>
                                </FormLabel>
                                <Input
                                    {...form.register("username")}
                                    id={`${fieldId}-username`}
                                    maxLength={loginItemMaxLengths.username}
                                    placeholder={intl.formatMessage({id: "username.placeholder"})}
                                    autoComplete="off"
                                    spellCheck={false}
                                    aria-invalid={!!errors.username}
                                    aria-describedby={`${fieldId}-username-error`}
                                />
                                <FieldError
                                    id={`${fieldId}-username-error`}
                                    errors={[errors.username]}
                                />
                            </Field>

                            <ItemPasswordField/>
                        </div>

                        <ItemNoteField/>
                    </FieldGroup>
                </ScrollArea>

                <FieldError errors={[errors.root]}/>

                <DialogFooter>
                    <DialogClose
                        render={<Button type="button" variant="outline"/>}
                    >
                        <FormattedMessage id={"cancel"}/>
                    </DialogClose>
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                    >
                        <FormattedMessage id={item ? "save-changes" : "create-item"}/>
                    </Button>
                </DialogFooter>
            </form>

            {/* Outside the form, because saving a project would submit it too. */}
            <EditProjectModal
                show={showNewProject}
                setShow={setShowNewProject}
                id={null}
                onSaved={(newProjectId) => form.setValue(
                    "projectId",
                    newProjectId,
                    {shouldDirty: true, shouldValidate: true},
                )}
            />
        </FormProvider>
    );
};

export default ItemForm;